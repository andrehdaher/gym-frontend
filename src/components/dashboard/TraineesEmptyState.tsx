import Button from "../common/Button";
import EmptyState from "../common/EmptyState";

interface TraineesEmptyStateProps {
  onAddTrainee: () => void;
}

const TraineesEmptyState = ({
  onAddTrainee,
}: TraineesEmptyStateProps) => {
  return <EmptyState title="لا يوجد متدربون بعد" description="أضف أول متدرب للبدء بإدارة الاشتراكات." className="min-h-90 lg:min-h-107.5" action={<Button variant="Primary" size="Large" onClick={onAddTrainee}>إضافة متدرب</Button>} />;
};

export default TraineesEmptyState;
