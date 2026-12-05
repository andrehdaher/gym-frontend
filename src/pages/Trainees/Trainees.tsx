import { useState } from "react";
import { Plus } from "lucide-react";
import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import TraineesTable from "../../components/dashboard/TraineesTable";
import Modal from "../../components/common/Modal";
import TraineeForm from "../../components/trainees/TraineeForm";
import useDashboardFilters from "../../hooks/useDashboardFilters";
import useTraineesTable from "../../hooks/useTraineesTable";
import { useGymStore } from "../../store/GymStore";

export default function Trainees() {
  const { trainees } = useGymStore();
  const { filters, updateFilter, resetFilters, hasActiveFilters } = useDashboardFilters();
  const { pageTrainees, totalItems, page, pageSize, setPage } = useTraineesTable(trainees, filters);
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  return <div className="space-y-6">
    <div className="flex min-h-[76px] flex-wrap items-center justify-between gap-4"><div><h1 className="text-[28px] font-medium leading-[44px]">المتدربين و الاشتراكات</h1><p className="text-sm leading-6 text-muted">تابع بيانات المتدربين و حالة اشتراكاتهم</p></div><button onClick={() => setOpen(true)} className="flex h-10 items-center gap-2 rounded-md bg-primary px-4 text-sm text-white"><Plus size={16} />إضافة متدرب</button></div>
    {message && <p role="status" className="rounded-md border border-green-200 bg-green-50 p-4 text-success">{message}</p>}
    <DashboardStats />
    <DashboardFilters filters={filters} hasActiveFilters={hasActiveFilters} onFilterChange={(key, value) => { updateFilter(key, value); setPage(1); }} onReset={() => { resetFilters(); setPage(1); }} />
    <TraineesTable trainees={pageTrainees} totalItems={totalItems} page={page} pageSize={pageSize} onPageChange={setPage} />
    <Modal isOpen={open} onClose={() => setOpen(false)} title="إضافة متدرب" description="أدخل بيانات المتدرب واختر باقة الاشتراك" wide><TraineeForm onCancel={() => setOpen(false)} onSaved={() => { setOpen(false); setMessage("تمت إضافة المتدرب بنجاح"); setPage(1); }} /></Modal>
  </div>;
}
