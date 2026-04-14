import { createFileRoute } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import PrintIcon from '@mui/icons-material/Print';
import MedicationIcon from '@mui/icons-material/Medication';
import { toast } from 'sonner';
import SearchInput from '@/components/common/SearchInput';
import Modal from '@/components/common/Modal';
import EmptyState from '@/components/common/EmptyState';
import { formatDate, getInitials } from '@/utils/helpers';
import { fetchPrescriptions, createPrescription, fetchPatients, fetchDoctors } from '@/services/api';

export const Route = createFileRoute('/prescriptions')({
  component: PrescriptionsPage,
});

function PrescriptionsPage() {
  const [prescriptions, setPrescriptions] = useState<any[]>([]);
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    patient_name: '',
    doctor_name: '',
    medications: [{ name: '', dosage: '', frequency: '', duration: '' }],
  });

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoading(true);
    try {
      const [prescriptionsData, patientsData, doctorsData] = await Promise.all([
        fetchPrescriptions(),
        fetchPatients(),
        fetchDoctors(),
      ]);
      setPrescriptions(Array.isArray(prescriptionsData) ? prescriptionsData : []);
      setPatients(Array.isArray(patientsData) ? patientsData : []);
      setDoctors(Array.isArray(doctorsData) ? doctorsData : []);
    } catch (error) {
      console.error('Failed to load data:', error);
      toast.error('Failed to load prescriptions');
    } finally {
      setLoading(false);
    }
  };

  const filtered = prescriptions.filter(p =>
    `${p.patient_name || ''} ${p.doctor_name || ''}`.toLowerCase().includes(search.toLowerCase())
  );

  const addMedication = () => {
    setForm(f => ({ 
      ...f, 
      medications: [...f.medications, { name: '', dosage: '', frequency: '', duration: '' }] 
    }));
  };

  const updateMedication = (index: number, field: string, value: string) => {
    setForm(f => ({
      ...f,
      medications: f.medications.map((m, i) => i === index ? { ...m, [field]: value } : m),
    }));
  };

  const removeMedication = (index: number) => {
    setForm(f => ({ 
      ...f, 
      medications: f.medications.filter((_, i) => i !== index) 
    }));
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    
    if (!form.patient_name || !form.doctor_name) {
      toast.error('Please select patient and doctor');
      return;
    }
    
    if (form.medications.some(m => !m.name)) {
      toast.error('All medications must have a name');
      return;
    }

    try {
      await createPrescription({
        patient_name: form.patient_name,
        doctor_name: form.doctor_name,
        medications: form.medications,
      });
      
      toast.success('Prescription created successfully');
      setModalOpen(false);
      setForm({ 
        patient_name: '', 
        doctor_name: '', 
        medications: [{ name: '', dosage: '', frequency: '', duration: '' }] 
      });
      loadAllData();
    } catch (error: any) {
      toast.error(error.message || 'Failed to create prescription');
    }
  };

  const handlePrint = (prescription: any) => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    printWindow.document.write(`
      <html>
        <head>
          <title>Prescription</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            h1 { color: #2563eb; }
            .header { border-bottom: 2px solid #e5e7eb; padding-bottom: 20px; margin-bottom: 20px; }
            .section { margin-bottom: 20px; }
            .medication { background: #f3f4f6; padding: 10px; margin-bottom: 10px; border-radius: 8px; }
            .rx { margin-top: 30px; font-style: italic; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>🏥 Medicare Hub</h1>
            <p>Prescription</p>
          </div>
          <div class="section">
            <p><strong>Patient:</strong> ${prescription.patient_name}</p>
            <p><strong>Doctor:</strong> ${prescription.doctor_name}</p>
            <p><strong>Date:</strong> ${formatDate(prescription.date)}</p>
          </div>
          <div class="section">
            <h3>Medications</h3>
            ${prescription.medications.map((m: any) => `
              <div class="medication">
                <strong>${m.name}</strong><br>
                Dosage: ${m.dosage}<br>
                Frequency: ${m.frequency}<br>
                Duration: ${m.duration}
              </div>
            `).join('')}
          </div>
          <div class="rx">
            <p>Dr. ${prescription.doctor_name}</p>
            <p>License: MCI-2025-${prescription.id}</p>
          </div>
        </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  const inputClass = 'w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm outline-none focus:border-primary';

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-muted-foreground">Loading prescriptions...</div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm">
          <SearchInput value={search} onChange={setSearch} placeholder="Search prescriptions..." />
        </div>
        <button 
          onClick={() => setModalOpen(true)} 
          className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-primary/90"
        >
          <AddIcon style={{ fontSize: 18 }} /> New Prescription
        </button>
      </div>

      {filtered.length === 0 ? (
        <EmptyState 
          title="No prescriptions" 
          description={search ? "No prescriptions match your search" : "Create a new prescription to get started"} 
        />
      ) : (
        <div className="space-y-4">
          {filtered.map((rx, i) => (
            <motion.div
              key={rx.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-5"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {getInitials(rx.patient_name || '')}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{rx.patient_name}</h4>
                    <p className="text-xs text-muted-foreground">
                      {rx.doctor_name} · {formatDate(rx.date)}
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => handlePrint(rx)} 
                  className="rounded-lg p-2 text-muted-foreground hover:bg-muted"
                >
                  <PrintIcon style={{ fontSize: 18 }} />
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {rx.medications?.map((med: any, j: number) => (
                  <div key={j} className="flex items-center gap-1.5 rounded-lg bg-muted px-3 py-1.5 text-xs">
                    <MedicationIcon style={{ fontSize: 14 }} className="text-primary" />
                    <span className="font-medium text-foreground">{med.name}</span>
                    <span className="text-muted-foreground">
                      · {med.dosage} · {med.frequency} · {med.duration}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="New Prescription" maxWidth="max-w-2xl">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="mb-1 block text-xs font-medium">Patient *</label>
              <select 
                className={inputClass} 
                value={form.patient_name} 
                onChange={e => setForm({ ...form, patient_name: e.target.value })}
              >
                <option value="">Select patient</option>
                {patients.map(p => (
                  <option key={p.id || p.patient_id} value={`${p.first_name} ${p.last_name}`}>
                    {p.first_name} {p.last_name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Doctor *</label>
              <select 
                className={inputClass} 
                value={form.doctor_name} 
                onChange={e => setForm({ ...form, doctor_name: e.target.value })}
              >
                <option value="">Select doctor</option>
                {doctors.map(d => (
                  <option key={d.id} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between">
              <label className="text-xs font-medium">Medications</label>
              <button 
                type="button" 
                onClick={addMedication} 
                className="text-xs font-medium text-primary hover:underline"
              >
                + Add medication
              </button>
            </div>
            <div className="space-y-2">
              {form.medications.map((med, index) => (
                <div key={index} className="flex items-center gap-2 rounded-lg border p-2">
                  <input 
                    className="flex-1 rounded-lg border-0 bg-transparent px-2 py-1 text-xs outline-none" 
                    placeholder="Name *" 
                    value={med.name} 
                    onChange={e => updateMedication(index, 'name', e.target.value)} 
                  />
                  <input 
                    className="w-20 rounded-lg border-0 bg-transparent px-2 py-1 text-xs outline-none" 
                    placeholder="Dosage" 
                    value={med.dosage} 
                    onChange={e => updateMedication(index, 'dosage', e.target.value)} 
                  />
                  <input 
                    className="w-24 rounded-lg border-0 bg-transparent px-2 py-1 text-xs outline-none" 
                    placeholder="Frequency" 
                    value={med.frequency} 
                    onChange={e => updateMedication(index, 'frequency', e.target.value)} 
                  />
                  <input 
                    className="w-20 rounded-lg border-0 bg-transparent px-2 py-1 text-xs outline-none" 
                    placeholder="Duration" 
                    value={med.duration} 
                    onChange={e => updateMedication(index, 'duration', e.target.value)} 
                  />
                  {form.medications.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => removeMedication(index)} 
                      className="text-xs text-destructive hover:underline"
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button 
              type="button" 
              onClick={() => setModalOpen(false)} 
              className="rounded-xl border px-4 py-2 text-sm hover:bg-muted"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="rounded-xl bg-primary px-4 py-2 text-sm text-white hover:bg-primary/90"
            >
              Create Prescription
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}