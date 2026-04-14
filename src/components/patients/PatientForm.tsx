import { useState } from 'react';
import { BLOOD_GROUPS, GENDER_OPTIONS } from '@/utils/constants';

interface PatientFormProps {
  patient?: Record<string, string> | null;
  onSave: (data: Record<string, string>) => void;
  onCancel: () => void;
}

export default function PatientForm({ patient, onSave, onCancel }: PatientFormProps) {
  const [form, setForm] = useState({
    first_name: patient?.first_name || '',
    last_name: patient?.last_name || '',
    dob: patient?.dob || '',
    gender: patient?.gender || '',
    phone: patient?.phone || '',
    email: patient?.email || '',
    blood_group: patient?.blood_group || '',
    address: patient?.address || '',
    emergency_contact: patient?.emergency_contact || '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.first_name.trim()) e.first_name = 'Required';
    if (!form.last_name.trim()) e.last_name = 'Required';
    if (!form.dob) e.dob = 'Required';
    if (!form.gender) e.gender = 'Required';
    if (!form.phone.trim()) e.phone = 'Required';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email';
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

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">First Name *</label>
          <input className={inputClass('first_name')} value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} />
          {errors.first_name && <p className="mt-1 text-xs text-destructive">{errors.first_name}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Last Name *</label>
          <input className={inputClass('last_name')} value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} />
          {errors.last_name && <p className="mt-1 text-xs text-destructive">{errors.last_name}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Date of Birth *</label>
          <input type="date" className={inputClass('dob')} value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })} />
          {errors.dob && <p className="mt-1 text-xs text-destructive">{errors.dob}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Gender *</label>
          <select className={inputClass('gender')} value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}>
            <option value="">Select</option>
            {GENDER_OPTIONS.map(g => <option key={g.value} value={g.value}>{g.label}</option>)}
          </select>
          {errors.gender && <p className="mt-1 text-xs text-destructive">{errors.gender}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Phone *</label>
          <input className={inputClass('phone')} value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          {errors.phone && <p className="mt-1 text-xs text-destructive">{errors.phone}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Email</label>
          <input type="email" className={inputClass('email')} value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          {errors.email && <p className="mt-1 text-xs text-destructive">{errors.email}</p>}
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Blood Group</label>
          <select className={inputClass('blood_group')} value={form.blood_group} onChange={e => setForm({ ...form, blood_group: e.target.value })}>
            <option value="">Select</option>
            {BLOOD_GROUPS.map(b => <option key={b} value={b}>{b}</option>)}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-foreground">Emergency Contact</label>
          <input className={inputClass('emergency_contact')} value={form.emergency_contact} onChange={e => setForm({ ...form, emergency_contact: e.target.value })} />
        </div>
      </div>
      <div>
        <label className="mb-1 block text-xs font-medium text-foreground">Address</label>
        <textarea className={`${inputClass('address')} resize-none`} rows={2} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" onClick={onCancel} className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted">Cancel</button>
        <button type="submit" className="rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90">
          {patient ? 'Update' : 'Add Patient'}
        </button>
      </div>
    </form>
  );
}
