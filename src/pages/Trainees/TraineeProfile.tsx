import { Link, useParams } from "react-router";
import ConfirmationDialog from "../../components/common/ConfirmationDialog";
import EmptyState from "../../components/common/EmptyState";
import Breadcrumbs from "../../components/navigation/Breadcrumbs";
import RenewSubscriptionModal from "../../components/trainees/RenewSubscriptionModal";
import SubscriptionHistory from "../../components/trainees/profile/SubscriptionHistory";
import TraineePackageInfo from "../../components/trainees/profile/TraineePackageInfo";
import TraineePersonalInfo from "../../components/trainees/profile/TraineePersonalInfo";
import TraineeProfileHeader from "../../components/trainees/profile/TraineeProfileHeader";
import TraineeSubscriptionSummary from "../../components/trainees/profile/TraineeSubscriptionSummary";
import useTrainees from "../../hooks/useTrainees";
import useTraineeProfile from "../../hooks/useTraineeProfile";
import type { Trainee } from "../../types/trainee";

export default function TraineeProfile() {
  const { id } = useParams();
  const { trainees } = useTrainees();
  const trainee = trainees.find((item) => item.id === id);
  if (!trainee) return <EmptyState title="المتدرب غير موجود" action={
    <Link to="/trainees" className="text-rust underline">العودة إلى المتدربين والاشتراكات</Link>
  } />;
  return <ProfileContent key={trainee.id} trainee={trainee} />;
}

function ProfileContent({ trainee }: { trainee: Trainee }) {
  const profile = useTraineeProfile(trainee);
  return (
    <div className="space-y-6 text-start wrap-anywhere lg:max-xl:p-2">
      <Breadcrumbs className="font-extrabold" items={[{ label: "المتدربون", to: "/trainees" }, { label: "ملف المتدرب" }]} />
      <form noValidate className="space-y-6" onSubmit={(event) => { event.preventDefault(); profile.save(); }}>
        <TraineeProfileHeader trainee={trainee} editing={profile.editing} canSave={profile.canSave}
          onEdit={profile.edit} onRenew={profile.requestRenewal} />
        <TraineeSubscriptionSummary trainee={trainee} />
        <TraineePersonalInfo values={profile.values} editing={profile.editing} onChange={profile.change}
          nameError={profile.nameError} phoneError={profile.phoneError} />
        <TraineePackageInfo trainee={trainee} />
      </form>
      <SubscriptionHistory entries={profile.entries} />
      <RenewSubscriptionModal trainee={profile.renewing ? trainee : null} onClose={profile.closeRenewal} onConfirm={profile.renew} />
      <ConfirmationDialog isOpen={profile.confirming} onClose={profile.cancelDiscard} onConfirm={profile.discard}
        title="لديك تغييرات غير محفوظة" destructive confirmLabel="تجاهل التغييرات" cancelLabel="متابعة التعديل"
        description={profile.leaving ? "هل تريد مغادرة الصفحة وتجاهل التغييرات التي أجريتها؟" : "هل تريد تجاهل التغييرات والانتقال إلى تجديد الاشتراك؟"} />
    </div>
  );
}
