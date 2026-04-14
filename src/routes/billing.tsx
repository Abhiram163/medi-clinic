import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import ReceiptIcon from '@mui/icons-material/Receipt';
import PaymentIcon from '@mui/icons-material/Payment';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import { toast } from 'sonner';
import Modal from '@/components/common/Modal';
import StatCard from '@/components/dashboard/StatCard';
import { formatCurrency, formatDate, getStatusColor } from '@/utils/helpers';
import { fetchBilling } from '@/services/api';

export const Route = createFileRoute('/billing')({
  component: BillingPage,
});

function BillingPage() {
  const [bills, setBills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalRevenue: 0,
    collected: 0,
    outstanding: 0
  });
  const [processingPayment, setProcessingPayment] = useState<string | null>(null);

  useEffect(() => {
    loadBills();
    
    // Check for payment success/cancel from URL
    const params = new URLSearchParams(window.location.search);
    const paymentStatus = params.get('payment');
    
    if (paymentStatus === 'success') {
      toast.success('Payment successful! Thank you for your payment.');
      // Clean URL
      window.history.replaceState({}, '', '/billing');
    } else if (paymentStatus === 'cancelled') {
      toast.error('Payment was cancelled.');
      window.history.replaceState({}, '', '/billing');
    }
  }, []);

  const loadBills = async () => {
    setLoading(true);
    try {
      const data = await fetchBilling();
      const billsArray = Array.isArray(data) ? data : [];
      setBills(billsArray);
      
      const total = billsArray.reduce((sum, b) => sum + (Number(b.amount) || 0), 0);
      const paid = billsArray.reduce((sum, b) => sum + (Number(b.paid) || 0), 0);
      
      setStats({
        totalRevenue: total,
        collected: paid,
        outstanding: total - paid
      });
    } catch (error) {
      console.error('Failed to load bills:', error);
      toast.error('Failed to load billing data');
    } finally {
      setLoading(false);
    }
  };

  const handleStripePayment = async (bill: any) => {
    const balance = (bill.amount || 0) - (bill.paid || 0);
    
    if (balance <= 0) {
      toast.error('No outstanding balance to pay');
      return;
    }
    
    setProcessingPayment(String(bill.id));
    
    try {
      const response = await fetch('http://localhost:8000/api/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bill_id: bill.id,
          amount: balance,
          patient_name: bill.patient_name
        })
      });
      
      const data = await response.json();
      
      if (data.url) {
        // Redirect to Stripe Checkout
        window.location.href = data.url;
      } else {
        throw new Error('Failed to create checkout session');
      }
    } catch (error: any) {
      toast.error(error.message || 'Payment failed');
      setProcessingPayment(null);
    }
  };

  const handlePrintReceipt = (bill: any) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    const balance = (bill.amount || 0) - (bill.paid || 0);
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Invoice #${bill.id}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            h1 { color: #635BFF; }
            .header { border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; margin-bottom: 20px; }
            .row { display: flex; justify-content: space-between; margin-bottom: 10px; }
            .total { font-size: 20px; font-weight: bold; margin-top: 20px; border-top: 2px solid #e5e7eb; padding-top: 20px; }
            .paid-stamp { color: #10b981; font-size: 24px; font-weight: bold; transform: rotate(-15deg); opacity: 0.3; }
            .stripe-badge { background: #635BFF; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🏥 Medicare Hub</h1>
            <p>Invoice #${bill.id}</p>
            <p>Date: ${bill.bill_date || new Date().toLocaleDateString()}</p>
            ${bill.payment_method === 'CARD' ? '<span class="stripe-badge">🔒 Paid via Stripe</span>' : ''}
          </div>
          <div class="row">
            <span><strong>Patient:</strong></span>
            <span>${bill.patient_name}</span>
          </div>
          <div class="row">
            <span><strong>Department:</strong></span>
            <span>${bill.department || 'General'}</span>
          </div>
          <div class="row">
            <span><strong>Total Amount:</strong></span>
            <span>${formatCurrency(bill.amount)}</span>
          </div>
          <div class="row">
            <span><strong>Paid Amount:</strong></span>
            <span>${formatCurrency(bill.paid)}</span>
          </div>
          <div class="row">
            <span><strong>Payment Method:</strong></span>
            <span>${bill.payment_method || 'PENDING'}</span>
          </div>
          <div class="total">
            <div class="row">
              <span>Balance Due:</span>
              <span>${formatCurrency(balance)}</span>
            </div>
          </div>
          <div style="margin-top: 40px;">
            <p>Status: <span style="color: ${bill.status === 'PAID' ? 'green' : bill.status === 'PARTIAL' ? 'orange' : 'red'};">${bill.status}</span></p>
          </div>
          ${bill.status === 'PAID' ? '<div class="paid-stamp">PAID</div>' : ''}
          <div style="margin-top: 60px; font-size: 12px; color: #6b7280;">
            <p>Thank you for choosing Medicare Hub!</p>
            <p>Payments securely processed by Stripe</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-muted-foreground">Loading billing data...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Billing & Payments</h1>
        <div className="flex items-center gap-2">
          <CreditCardIcon className="text-primary" />
          <span className="text-xs text-muted-foreground">Payments secured by Stripe</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard 
          title="Total Revenue" 
          value={formatCurrency(stats.totalRevenue)} 
          icon={AttachMoneyIcon} 
          gradient="stat-gradient-blue" 
        />
        <StatCard 
          title="Collected" 
          value={formatCurrency(stats.collected)} 
          icon={CheckCircleIcon} 
          gradient="stat-gradient-teal" 
        />
        <StatCard 
          title="Outstanding" 
          value={formatCurrency(stats.outstanding)} 
          icon={WarningAmberIcon} 
          gradient="stat-gradient-amber" 
        />
      </div>

      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs text-muted-foreground">
                <th className="px-5 py-3 font-medium">Invoice #</th>
                <th className="px-5 py-3 font-medium">Patient</th>
                <th className="px-5 py-3 font-medium">Department</th>
                <th className="px-5 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Amount</th>
                <th className="px-5 py-3 font-medium">Paid</th>
                <th className="px-5 py-3 font-medium">Balance</th>
                <th className="px-5 py-3 font-medium">Payment Method</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {bills.length === 0 ? (
                <tr>
                  <td colSpan={10} className="px-5 py-8 text-center text-muted-foreground">
                    No billing records found.
                  </td>
                </tr>
              ) : (
                bills.map((bill, i) => {
                  const balance = (bill.amount || 0) - (bill.paid || 0);
                  return (
                    <motion.tr
                      key={bill.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: i * 0.04 }}
                      className="border-b border-border/50 last:border-0 hover:bg-muted/20"
                    >
                      <td className="px-5 py-3 font-medium text-primary">#{bill.id}</td>
                      <td className="px-5 py-3 font-medium text-foreground">{bill.patient_name}</td>
                      <td className="px-5 py-3 text-muted-foreground">{bill.department || 'General'}</td>
                      <td className="px-5 py-3 text-muted-foreground">{formatDate(bill.bill_date)}</td>
                      <td className="px-5 py-3 font-medium text-foreground">{formatCurrency(bill.amount)}</td>
                      <td className="px-5 py-3 text-green-600">{formatCurrency(bill.paid)}</td>
                      <td className="px-5 py-3 font-medium text-foreground">{formatCurrency(balance)}</td>
                      <td className="px-5 py-3">
                        {bill.payment_method ? (
                          <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs">
                            {bill.payment_method === 'CARD' && <CreditCardIcon style={{ fontSize: 12 }} />}
                            {bill.payment_method}
                          </span>
                        ) : (
                          <span className="text-muted-foreground">—</span>
                        )}
                      </td>
                      <td className="px-5 py-3">
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(bill.status)}`}>
                          {bill.status || 'PENDING'}
                        </span>
                      </td>
                      <td className="px-5 py-3">
                        <div className="flex gap-1">
                          {bill.status !== 'PAID' && balance > 0 && (
                            <button 
                              onClick={() => handleStripePayment(bill)} 
                              disabled={processingPayment === String(bill.id)}
                              className="flex items-center gap-1 rounded-lg bg-[#635BFF] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#4F46E5] disabled:opacity-50"
                            >
                              <CreditCardIcon style={{ fontSize: 14 }} />
                              {processingPayment === String(bill.id) ? 'Processing...' : 'Pay Now'}
                            </button>
                          )}
                          <button 
                            onClick={() => handlePrintReceipt(bill)} 
                            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
                            title="Print Receipt"
                          >
                            <ReceiptIcon style={{ fontSize: 16 }} />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}