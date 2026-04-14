import { createFileRoute } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import PeopleIcon from '@mui/icons-material/People';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import TodayIcon from '@mui/icons-material/Today';
import AddIcon from '@mui/icons-material/Add';
import { Link } from '@tanstack/react-router';
import StatCard from '@/components/dashboard/StatCard';
import RevenueChart from '@/components/dashboard/RevenueChart';
import StatusChart from '@/components/dashboard/StatusChart';
import { formatCurrency, formatDate, getStatusColor, formatFullDate } from '@/utils/helpers';
import { fetchDashboard } from '@/services/api';

export const Route = createFileRoute('/')({
  component: Dashboard,
});

function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const dashboardData = await fetchDashboard();
      setData(dashboardData);
    } catch (error) {
      console.error('Failed to load dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-muted-foreground">Loading dashboard...</div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex h-96 items-center justify-center">
        <div className="text-muted-foreground">No data available</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-2xl font-bold text-foreground">Welcome back, Admin 👋</h1>
        <p className="text-sm text-muted-foreground">{formatFullDate()}</p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Patients" value={data.total_patients || 0} icon={PeopleIcon} gradient="stat-gradient-blue" />
        <StatCard title="Total Appointments" value={data.total_appointments || 0} icon={CalendarMonthIcon} gradient="stat-gradient-teal" />
        <StatCard title="Revenue" value={formatCurrency(data.gross_revenue || 0)} icon={AttachMoneyIcon} gradient="stat-gradient-amber" />
        <StatCard title="Today's Appointments" value={data.todays_appointments || 0} icon={TodayIcon} gradient="stat-gradient-rose" />
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <RevenueChart data={data.revenue_by_dept || []} />
        <StatusChart data={data.appointments_by_status || {}} />
      </div>

      <div className="glass-card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Recent Appointments</h3>
          <Link to="/appointments" className="text-xs font-medium text-primary hover:underline">View all</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs text-muted-foreground">
                <th className="pb-3 pr-4 font-medium">Patient</th>
                <th className="pb-3 pr-4 font-medium">Doctor</th>
                <th className="pb-3 pr-4 font-medium">Department</th>
                <th className="pb-3 pr-4 font-medium">Date</th>
                <th className="pb-3 pr-4 font-medium">Time</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {(data.recent_appointments || []).map((apt: any, i: number) => (
                <motion.tr
                  key={apt.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-b border-border/50 last:border-0"
                >
                  <td className="py-3 pr-4 font-medium text-foreground">{apt.patient_name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{apt.doctor_name}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{apt.department}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{formatDate(apt.date)}</td>
                  <td className="py-3 pr-4 text-muted-foreground">{apt.time}</td>
                  <td className="py-3">
                    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(apt.status)}`}>
                      {apt.status}
                    </span>
                  </td>
                </motion.tr>
              ))}
              {(!data.recent_appointments || data.recent_appointments.length === 0) && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No recent appointments
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex gap-3">
        <Link to="/patients" className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg">
          <AddIcon style={{ fontSize: 18 }} /> New Patient
        </Link>
        <Link to="/appointments" className="inline-flex items-center gap-2 rounded-xl bg-secondary px-4 py-2.5 text-sm font-medium text-secondary-foreground transition-all hover:bg-secondary/90 hover:shadow-lg">
          <AddIcon style={{ fontSize: 18 }} /> New Appointment
        </Link>
      </div>
    </div>
  );
}