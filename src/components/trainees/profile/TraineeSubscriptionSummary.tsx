import { money, purchase } from "../../../functions/currency";
import Card from "../../common/Card";
import SubscriptionStatus from "../../dashboard/SubscriptionStatus";
import { subscriptionPackages } from "../../../constants/subscriptionPackages";
import { formatExpiryDate } from "../../../functions/trainees";
import type { Trainee } from "../../../types/trainee";

export default function TraineeSubscriptionSummary({ trainee }: { trainee: Trainee }) {
  const { packageName: label, price, currency } = trainee.purchase ?? purchase(subscriptionPackages[trainee.package], "USD");
  const start = trainee.startDate ? formatExpiryDate(trainee.startDate) : "—";
  return <Card variant="information" fullWidth className="bg-white! [&_h3]:font-extrabold [&_p]:font-medium"
    title={`اشتراك ${trainee.name}`}
    description={<bdi dir="rtl"><span className="text-rust">الاشتراك الحالي:</span> {label} — {money(price, currency)} · بدأ في {start}</bdi>}
    badge={<SubscriptionStatus badge status={trainee.status} />} />;
}
