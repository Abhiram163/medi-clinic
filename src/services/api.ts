import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || error.message || 'Something went wrong';
    return Promise.reject(new Error(message));
  }
);

// Dashboard
export const fetchDashboard = () => api.get('/dashboard').then(r => r.data);

// Patients
export const fetchPatients = (params?: Record<string, unknown>) => api.get('/patients', { params }).then(r => r.data);
export const createPatient = (data: Record<string, unknown>) => api.post('/patients', data).then(r => r.data);
export const updatePatient = (id: string, data: Record<string, unknown>) => api.put(`/patients/${id}`, data).then(r => r.data);
export const deletePatient = (id: string) => api.delete(`/patients/${id}`).then(r => r.data);

// Doctors
export const fetchDoctors = () => api.get('/doctors').then(r => r.data);

// Appointments
export const fetchAppointments = (params?: Record<string, unknown>) => api.get('/appointments', { params }).then(r => r.data);
export const createAppointment = (data: Record<string, unknown>) => api.post('/appointments', data).then(r => r.data);
export const updateAppointmentStatus = (id: string, status: string) => api.patch(`/appointments/${id}/status`, { status }).then(r => r.data);

// Billing
export const fetchBilling = (params?: Record<string, unknown>) => api.get('/billing', { params }).then(r => r.data);
export const generateBill = (appointmentId: string) => api.post(`/billing/generate/${appointmentId}`).then(r => r.data);

// Prescriptions
export const fetchPrescriptions = (params?: Record<string, unknown>) => api.get('/prescriptions', { params }).then(r => r.data);
export const createPrescription = (data: Record<string, unknown>) => api.post('/prescriptions', data).then(r => r.data);

export default api;
