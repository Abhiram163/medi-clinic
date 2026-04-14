import { createFileRoute } from '@tanstack/react-router';
import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AddIcon from '@mui/icons-material/Add';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { toast } from 'sonner';

import SearchInput from '@/components/common/SearchInput';
import Modal from '@/components/common/Modal';
import Pagination from '@/components/common/Pagination';
import EmptyState from '@/components/common/EmptyState';
import PatientForm from '@/components/patients/PatientForm';

import { getInitials, exportToCsv } from '@/utils/helpers';
import { fetchPatients, createPatient } from '@/services/api';

export const Route = createFileRoute('/patients')({
  component: PatientsPage,
});

function PatientsPage() {
  const [search, setSearch] = useState('');
  const [patients, setPatients] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    setLoading(true);
    try {
      const data = await fetchPatients();
      setPatients(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Failed to fetch patients:', error);
      toast.error('Failed to load patients');
      setPatients([]);
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(
    () =>
      patients.filter((p) =>
        `${p.first_name || ''} ${p.last_name || ''} ${p.phone || ''}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [patients, search]
  );

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleSave = async (data: any) => {
    try {
      await createPatient({
        first_name: data.first_name,
        last_name: data.last_name,
        dob: data.dob,
        gender: data.gender,
        phone: data.phone,
        email: data.email,
        blood_group: data.blood_group,
        address: data.address,
        emergency_contact: data.emergency_contact,
      });

      toast.success('Patient added successfully');
      setModalOpen(false);
      await loadPatients(); // Reload patients
    } catch (error: any) {
      console.error('Error adding patient:', error);
      toast.error(error.message || 'Error adding patient');
    }
  };

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="text-muted-foreground">Loading patients...</div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="w-full max-w-sm">
          <SearchInput 
            value={search} 
            onChange={setSearch} 
            placeholder="Search patients..." 
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportToCsv(patients, 'patients')}
            className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-sm hover:bg-muted"
          >
            <FileDownloadIcon style={{ fontSize: 16 }} /> Export CSV
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-sm text-white"
          >
            <AddIcon style={{ fontSize: 18 }} /> Add Patient
          </button>
        </div>
      </div>

      {paginated.length === 0 ? (
        <EmptyState 
          title="No patients found" 
          description={search ? "Try a different search term" : "Add a new patient to get started"} 
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {paginated.map((p, i) => (
              <motion.div
                key={p.id || p.patient_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4"
              >
                <div className="flex gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {getInitials(`${p.first_name || ''} ${p.last_name || ''}`)}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-medium">{p.first_name} {p.last_name}</h4>
                    <p className="text-xs text-muted-foreground">{p.phone}</p>
                    {p.gender && (
                      <span className="mt-1 inline-block rounded-full bg-secondary/10 px-2 py-0.5 text-xs text-secondary">
                        {p.gender === 'M' ? 'Male' : p.gender === 'F' ? 'Female' : 'Other'}
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {totalPages > 1 && (
        <Pagination 
          currentPage={page} 
          totalPages={totalPages} 
          onPageChange={setPage} 
        />
      )}

      <Modal 
        open={modalOpen} 
        onClose={() => setModalOpen(false)} 
        title="Add New Patient"
      >
        <PatientForm 
          onSave={handleSave} 
          onCancel={() => setModalOpen(false)} 
        />
      </Modal>
    </div>
  );
}