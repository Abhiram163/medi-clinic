export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'] as const;

export const GENDER_OPTIONS = [
  { value: 'male', label: 'Male' },
  { value: 'female', label: 'Female' },
  { value: 'other', label: 'Other' },
] as const;

export const APPOINTMENT_STATUSES = [
  { value: 'ALL', label: 'All', color: 'bg-muted text-muted-foreground' },
  { value: 'SCHEDULED', label: 'Scheduled', color: 'bg-info text-info-foreground' },
  { value: 'COMPLETED', label: 'Completed', color: 'bg-success text-success-foreground' },
  { value: 'CANCELLED', label: 'Cancelled', color: 'bg-destructive text-destructive-foreground' },
] as const;

export const DEPARTMENTS = [
  'Cardiology', 'Dermatology', 'Neurology', 'Orthopedics',
  'Pediatrics', 'Psychiatry', 'Radiology', 'General Medicine',
] as const;

export const TIME_SLOTS = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
  '04:00 PM', '04:30 PM', '05:00 PM',
] as const;

export const CHART_COLORS = ['#2563eb', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

// Mock data for demo
export const MOCK_DASHBOARD = {
  total_patients: 156,
  total_appointments: 42,
  todays_appointments: 8,
  gross_revenue: 125000,
  collected_revenue: 98000,
  outstanding: 27000,
  revenue_by_dept: [
    { dept_name: 'Cardiology', collected: 45000, outstanding: 12000 },
    { dept_name: 'Dermatology', collected: 32000, outstanding: 5000 },
    { dept_name: 'Neurology', collected: 28000, outstanding: 8000 },
    { dept_name: 'Orthopedics', collected: 18000, outstanding: 2000 },
  ],
  appointments_by_status: { SCHEDULED: 25, COMPLETED: 12, CANCELLED: 5 },
  recent_appointments: [
    { id: '1', patient_name: 'John Smith', doctor_name: 'Dr. Sarah Wilson', department: 'Cardiology', date: '2026-04-14', time: '10:00 AM', status: 'SCHEDULED' },
    { id: '2', patient_name: 'Emily Davis', doctor_name: 'Dr. Mike Chen', department: 'Dermatology', date: '2026-04-14', time: '11:00 AM', status: 'COMPLETED' },
    { id: '3', patient_name: 'Robert Johnson', doctor_name: 'Dr. Lisa Park', department: 'Neurology', date: '2026-04-14', time: '02:00 PM', status: 'SCHEDULED' },
    { id: '4', patient_name: 'Maria Garcia', doctor_name: 'Dr. Sarah Wilson', department: 'Cardiology', date: '2026-04-13', time: '09:30 AM', status: 'COMPLETED' },
    { id: '5', patient_name: 'James Brown', doctor_name: 'Dr. Mike Chen', department: 'Orthopedics', date: '2026-04-13', time: '03:00 PM', status: 'CANCELLED' },
  ],
};

export const MOCK_PATIENTS = [
  { id: '1', first_name: 'John', last_name: 'Smith', dob: '1985-03-15', gender: 'male', phone: '+1234567890', email: 'john@example.com', blood_group: 'A+', address: '123 Main St', emergency_contact: '+1987654321' },
  { id: '2', first_name: 'Emily', last_name: 'Davis', dob: '1990-07-22', gender: 'female', phone: '+1234567891', email: 'emily@example.com', blood_group: 'B+', address: '456 Oak Ave', emergency_contact: '+1987654322' },
  { id: '3', first_name: 'Robert', last_name: 'Johnson', dob: '1978-11-08', gender: 'male', phone: '+1234567892', email: 'robert@example.com', blood_group: 'O-', address: '789 Pine Rd', emergency_contact: '+1987654323' },
  { id: '4', first_name: 'Maria', last_name: 'Garcia', dob: '1995-01-30', gender: 'female', phone: '+1234567893', email: 'maria@example.com', blood_group: 'AB+', address: '321 Elm St', emergency_contact: '+1987654324' },
  { id: '5', first_name: 'James', last_name: 'Brown', dob: '1982-09-12', gender: 'male', phone: '+1234567894', email: 'james@example.com', blood_group: 'O+', address: '654 Maple Dr', emergency_contact: '+1987654325' },
  { id: '6', first_name: 'Sarah', last_name: 'Wilson', dob: '1988-05-18', gender: 'female', phone: '+1234567895', email: 'sarah@example.com', blood_group: 'A-', address: '987 Cedar Ln', emergency_contact: '+1987654326' },
];

export const MOCK_DOCTORS = [
  { id: '1', name: 'Dr. Sarah Wilson', specialty: 'Cardiology', department: 'Cardiology' },
  { id: '2', name: 'Dr. Mike Chen', specialty: 'Dermatology', department: 'Dermatology' },
  { id: '3', name: 'Dr. Lisa Park', specialty: 'Neurology', department: 'Neurology' },
  { id: '4', name: 'Dr. David Kim', specialty: 'Orthopedics', department: 'Orthopedics' },
];

export const MOCK_APPOINTMENTS = [
  { id: '1', patient_name: 'John Smith', doctor_name: 'Dr. Sarah Wilson', specialty: 'Cardiology', date: '2026-04-14', time: '10:00 AM', status: 'SCHEDULED', notes: 'Regular checkup' },
  { id: '2', patient_name: 'Emily Davis', doctor_name: 'Dr. Mike Chen', specialty: 'Dermatology', date: '2026-04-14', time: '11:00 AM', status: 'COMPLETED', notes: 'Skin consultation' },
  { id: '3', patient_name: 'Robert Johnson', doctor_name: 'Dr. Lisa Park', specialty: 'Neurology', date: '2026-04-14', time: '02:00 PM', status: 'SCHEDULED', notes: 'Follow-up visit' },
  { id: '4', patient_name: 'Maria Garcia', doctor_name: 'Dr. Sarah Wilson', specialty: 'Cardiology', date: '2026-04-15', time: '09:30 AM', status: 'SCHEDULED', notes: 'ECG Test' },
  { id: '5', patient_name: 'James Brown', doctor_name: 'Dr. David Kim', specialty: 'Orthopedics', date: '2026-04-13', time: '03:00 PM', status: 'CANCELLED', notes: 'Knee pain' },
  { id: '6', patient_name: 'Sarah Wilson', doctor_name: 'Dr. Mike Chen', specialty: 'Dermatology', date: '2026-04-13', time: '04:00 PM', status: 'COMPLETED', notes: 'Allergy test' },
];

export const MOCK_BILLS = [
  { id: '1', patient_name: 'John Smith', appointment_id: '1', amount: 2500, paid: 2500, status: 'PAID', date: '2026-04-14', department: 'Cardiology' },
  { id: '2', patient_name: 'Emily Davis', appointment_id: '2', amount: 1800, paid: 1800, status: 'PAID', date: '2026-04-14', department: 'Dermatology' },
  { id: '3', patient_name: 'Robert Johnson', appointment_id: '3', amount: 3200, paid: 1000, status: 'PARTIAL', date: '2026-04-14', department: 'Neurology' },
  { id: '4', patient_name: 'Maria Garcia', appointment_id: '4', amount: 4500, paid: 0, status: 'UNPAID', date: '2026-04-15', department: 'Cardiology' },
  { id: '5', patient_name: 'James Brown', appointment_id: '5', amount: 2000, paid: 2000, status: 'PAID', date: '2026-04-13', department: 'Orthopedics' },
];

export const MOCK_PRESCRIPTIONS = [
  { id: '1', patient_name: 'John Smith', doctor_name: 'Dr. Sarah Wilson', date: '2026-04-14', medications: [
    { name: 'Atorvastatin', dosage: '10mg', frequency: 'Once daily', duration: '30 days' },
    { name: 'Aspirin', dosage: '75mg', frequency: 'Once daily', duration: '30 days' },
  ]},
  { id: '2', patient_name: 'Emily Davis', doctor_name: 'Dr. Mike Chen', date: '2026-04-14', medications: [
    { name: 'Cetirizine', dosage: '10mg', frequency: 'Once daily', duration: '7 days' },
  ]},
  { id: '3', patient_name: 'Robert Johnson', doctor_name: 'Dr. Lisa Park', date: '2026-04-13', medications: [
    { name: 'Gabapentin', dosage: '300mg', frequency: 'Twice daily', duration: '14 days' },
    { name: 'Ibuprofen', dosage: '400mg', frequency: 'As needed', duration: '7 days' },
  ]},
];
