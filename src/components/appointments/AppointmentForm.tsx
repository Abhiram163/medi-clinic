import { useState, useEffect } from 'react';
import { TIME_SLOTS } from '@/utils/constants';
import { fetchPatients } from '@/services/api';

interface AppointmentFormProps {
  onSave: (data: Record<string, string>) => void;
  onCancel: () => void;
}

export default function AppointmentForm({ onSave, onCancel }: AppointmentFormProps) {
  const [patients, setPatients] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [form, setForm] = useState({
    patient_name: '',
    doctor_name: '',
    date: '',
    time: '',
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    loadPatients();
    loadDoctors();
  }, []);

  const loadPatients = async () => {
    try {
      const data = await fetchPatients();
      setPatients(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load patients:', error);
    }
  };

  const loadDoctors = async () => {
    try {
      const { fetchDoctors } = await import('@/services/api');
      const data = await fetchDoctors();
      setDoctors(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to load doctors:', error);
    }
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.patient_name) e.patient_name = 'Required';
    if (!form.doctor_name) e.doctor_name = 'Required';
    if (!form.date) e.date = 'Required';
    if (!form.time) e.time = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (validate()) onSave(form);
  };

  const inputClass = (field: string) =>
    `w-full rounded-xl border px-3 py-2.5 text-sm bg-background text-foreground outline-none transition-all focus:border-primary focus:ring-2 focus:ring-ring/20 ${
      errors[field] ? 'border-destructive' : 'border-border'
    }`;

  const today = new Date().toISOString().split('T')[0];

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="mb-1 block text-xs font-medium text-foreground">Patient *</label>
        <select className={inputClass('patient_name')} value={form.patient_name} onChange={e => setForm({ ...form, patient_name: e.target.value })}>
          <option value="">Select patient</option>
          {patients.map(p => (
            <option key={p.id || p.patient_id} value={`${p.first_name} ${p.last_name}`}>
              {p.first_name} {p.last_name}
            </option>
          ))}
        </select>
        {errors.patient_name && <p className="mt-1 text-xs text-destructive">{errors.patient_name}</p>}
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-foreground">Doctor *</label>
        <select className={inputClass('doctor_name')} value={form.doctor_name} onChange={e => setForm({ ...form, doctor_name: e.target.value })}>
          <option value="">Select doctor</option>
          {doctors.map(d => (
            <option key={d.id} value={d.name}>{d.name} — {d.specialty}</option>
          ))}
        </select>
        {errors.doctor_name && <p className="mt-1 text-xs text-destructive">{errors.doctor_name}</p>}
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Date *</label>
          <input type="date" min={today} className={inputClass('date')} value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} />
          {errors.date && <p className="mt-1 text-xs text-destructive">{errors.date}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Time *</label>
          <select className={inputClass('time')} value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}>
            <option value="">Select time</option>
            {TIME_SLOTS.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          {errors.time && <p className="mt-1 text-xs text-destructive">{errors.time}</p>}
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-foreground">Notes</label>
        <textarea className={`${inputClass('notes')} resize-none`} rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted">Cancel</button>
        <button type="submit" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">Book Appointment</button>
      </div>
    </form>
  );
}