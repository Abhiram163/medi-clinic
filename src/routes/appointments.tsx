import { createFileRoute } from '@tanstack/react-router';
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { toast } from 'sonner';
import SearchInput from '@/components/common/SearchInput';
import Modal from '@/components/common/Modal';
import EmptyState from '@/components/common/EmptyState';
import AppointmentForm from '@/components/appointments/AppointmentForm';
import { APPOINTMENT_STATUSES } from '@/utils/constants';
import { getInitials, getStatusColor, formatDate } from '@/utils/helpers';
import { fetchAppointments, createAppointment, updateAppointmentStatus, fetchDoctors } from '@/services/api';

export const Route = createFileRoute('/appointments')({
  component: AppointmentsPage,
});

function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [menuId, setMenuId] = useState<string | null>(null);

  useEffect(() => {
    loadAppointments();
    loadDoctors();
  }, []);

  const loadAppointments = async () => {
    try {
      const data = await fetchAppointments();
      setAppointments(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
      toast.error('Failed to load appointments');
    } finally {
      setLoading(false);
    }
  };

  const loadDoctors = async () => {
    try {
      const data = await fetchDoctors();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch doctors:', error);
    }
  };

  const filtered = useMemo(() => {
    let list = appointments;
    if (filter !== 'ALL') list = list.filter(a => a.status === filter);
    if (search) list = list.filter(a => 
      `${a.patient_name || ''} ${a.doctor_name || ''}`.toLowerCase().includes(search.toLowerCase())
    );
    return list;
  }, [appointments, filter, search]);

  const handleStatusChange = async (id: string, status: string) => {
    try {
      await updateAppointmentStatus(id, status);
      toast.success(`Appointment marked as ${status.toLowerCase()}`);
      setMenuId(null);
      await loadAppointments();
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  const handleAdd = async (data: any) => {
    try {
      await createAppointment(data);
      setModalOpen(false);
      toast.success('Appointment booked successfully');
      await loadAppointments();
    } catch (error: any) {
      toast.error(error.message || 'Failed to book appointment');
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-muted-foreground">Loading appointments...</div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm">
          <SearchInput value={search} onChange={setSearch} placeholder="Search appointments..." />
        </div>
        <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          <AddIcon style={{ fontSize: 18 }} /> New Appointment
        </button>
      </div>

      <div className="flex gap-2 flex-wrap">
        {APPOINTMENT_STATUSES.map(s => (
          <button
            key={s.value}
            onClick={() => setFilter(s.value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all ${
              filter === s.value ? 'bg-primary text-primary-foreground shadow-md' : 'bg-muted text-muted-foreground hover:bg-accent'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title="No appointments" description="No appointments match your criteria." />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {filtered.map((apt, i) => (
              <motion.div
                key={apt.id || apt.appointment_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.04 }}
                className="glass-card relative p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                    {getInitials(apt.patient_name || '')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-foreground">{apt.patient_name}</h4>
                    <p className="text-xs text-muted-foreground">{apt.doctor_name} · {apt.specialty || apt.specialization}</p>
                    <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                      <AccessTimeIcon style={{ fontSize: 14 }} />
                      {formatDate(apt.date)} · {apt.time}
                    </div>
                    <div className="mt-2">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(apt.status)}`}>
                        {apt.status}
                      </span>
                    </div>
                  </div>
                  <div className="relative">
                    <button onClick={() => setMenuId(menuId === apt.id ? null : apt.id)} className="rounded-lg p-1 text-muted-foreground hover:bg-muted">
                      <MoreVertIcon style={{ fontSize: 18 }} />
                    </button>
                    {menuId === apt.id && (
                      <div className="absolute right-0 top-8 z-10 w-36 rounded-xl border border-border bg-card p-1 shadow-lg">
                        <button onClick={() => handleStatusChange(apt.id, 'COMPLETED')} className="w-full rounded-lg px-3 py-1.5 text-left text-xs text-foreground hover:bg-muted">Mark Completed</button>
                        <button onClick={() => handleStatusChange(apt.id, 'CANCELLED')} className="w-full rounded-lg px-3 py-1.5 text-left text-xs text-destructive hover:bg-destructive/10">Cancel</button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Book Appointment" maxWidth="max-w-xl">
        <AppointmentForm onSave={handleAdd} onCancel={() => setModalOpen(false)} />
      </Modal>
    </div>
  );
}