import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Plus } from "lucide-react";
import Button from "../../components/common/Button";
import { useToast } from "../../components/common/Toast";
import DashboardStats from "../../components/dashboard/DashboardStats";
import DashboardFilters from "../../components/dashboard/DashboardFilters";
import TraineesTable from "../../components/dashboard/TraineesTable";
import TraineesEmptyState from "../../components/dashboard/TraineesEmptyState";
import AddTraineeModal from "../../components/trainees/AddTraineeModal";
import RenewSubscriptionModal from "../../components/trainees/RenewSubscriptionModal";
import useTrainees from "../../hooks/useTrainees";
import { filterTrainees } from "../../functions/trainees";
import { packageOptions, statusOptions } from "../../constants/filters";
import type { DashboardFiltersData } from "../../types/filters";
import type { Trainee, NewTrainee } from "../../types/trainee";
import type { TableSort } from "../../components/common/Table";

const PAGE_SIZE = 6;
const sortKeys = new Set(["name", "phone", "package", "expiry", "status"]);

export default function Trainees() {
  const { trainees, addTrainee, renewTrainee } = useTrainees();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const [search, setSearch] = useState(params.get("q") ?? "");
  const [addOpen, setAddOpen] = useState(false);
  const [renewTarget, setRenewTarget] = useState<Trainee | null>(null);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setParams((current) => {
        if ((current.get("q") ?? "") === search) return current;
        const next = new URLSearchParams(current);
        if (search) next.set("q", search); else next.delete("q");
        next.delete("page");
        return next;
      }, { replace: true });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [search, setParams]);
  const status = statusOptions.some((option) => option.value === params.get("status"))
    ? params.get("status") as DashboardFiltersData["status"] : "all";
  const packageType = packageOptions.some((option) => option.value === params.get("package"))
    ? params.get("package") as DashboardFiltersData["package"] : "all";
  const filters: DashboardFiltersData = { search: params.get("q") ?? "", status, package: packageType };
  const sortKey = params.get("sort");
  const sort: TableSort = sortKey && sortKeys.has(sortKey)
    ? { key: sortKey, direction: params.get("dir") === "desc" ? "desc" : "asc" } : null;
  const setQuery = (changes: Record<string, string | null>) => {
    setParams((current) => {
      const next = new URLSearchParams(current);
      for (const [key, value] of Object.entries(changes)) {
        if (value) next.set(key, value); else next.delete(key);
      }
      return next;
    }, { replace: true });
  };
  const filtered = filterTrainees(trainees, filters);
  const sorted = sort ? [...filtered].sort((a, b) => {
    const value = (trainee: Trainee) => sort.key === "expiry" ? trainee.expiryDate : String(trainee[sort.key as keyof Trainee] ?? "");
    const result = value(a).localeCompare(value(b), "ar", { numeric: true });
    return sort.direction === "asc" ? result : -result;
  }) : filtered;
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const requestedPage = Number(params.get("page"));
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? Math.min(requestedPage, totalPages) : 1;
  const pageTrainees = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const handleFilterChange = <K extends keyof DashboardFiltersData>(key: K, value: DashboardFiltersData[K]) => {
    if (key === "search") { setSearch(value); return; }
    setQuery({ [key]: value === "all" ? null : value, page: null });
  };
  const handleAdd = (trainee: NewTrainee) => {
    addTrainee(trainee);
    setQuery({ q: null, status: null, package: null, page: null });
    setSearch("");
    showToast({ tone: "success", title: "تمت إضافة المتدرب بنجاح" });
  };
  return (
    <div className="min-w-0 space-y-6">
      <header className="flex min-h-19 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-[30px] font-medium leading-11 text-heading">المتدربين والاشتراكات</h1>
          <p className="text-sm leading-6 text-muted">تابع بيانات المتدربين وحالة اشتراكاتهم</p>
        </div>
        <Button variant="Primary" type="button" onClick={() => setAddOpen(true)} className="w-fit"><Plus size={20} />إضافة متدرب</Button>
      </header>
      <DashboardStats />
      {trainees.length === 0 ? <TraineesEmptyState onAddTrainee={() => setAddOpen(true)} /> : (
        <div className="min-w-0 space-y-4 pt-2">
          <DashboardFilters filters={{ ...filters, search }}
            hasActiveFilters={Boolean(search || status !== "all" || packageType !== "all")}
            onFilterChange={handleFilterChange}
            onReset={() => { setSearch(""); setQuery({ q: null, status: null, package: null, page: null }); }} />
          <TraineesTable trainees={pageTrainees} totalItems={sorted.length} page={page} pageSize={PAGE_SIZE}
            onPageChange={(next) => setQuery({ page: next === 1 ? null : String(next) })}
            sort={sort} onSortChange={(next) => setQuery({ sort: next?.key ?? null, dir: next?.direction ?? null, page: null })}
            onViewAccount={(trainee) => navigate(`/trainees/${trainee.id}`)}
            onRowDoubleClick={(trainee) => navigate(`/trainees/${trainee.id}`)}
            onRenewSubscription={setRenewTarget} />
        </div>
      )}
      <AddTraineeModal isOpen={addOpen} onClose={() => setAddOpen(false)} onAdd={handleAdd} />
      <RenewSubscriptionModal trainee={renewTarget} onClose={() => setRenewTarget(null)} onConfirm={(packageValue, startDate, expiryDate) => {
        if (!renewTarget) return;
        renewTrainee(renewTarget.id, packageValue, startDate, expiryDate);
        setRenewTarget(null);
        showToast({ tone: "success", title: "تم تجديد الاشتراك بنجاح", description: `تم تحديث اشتراك المتدرب ${renewTarget.name}` });
      }} />
    </div>
  );
}
