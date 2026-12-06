import { UsersRound } from "lucide-react";

interface TraineesEmptyStateProps {
  onAddTrainee: () => void;
}

const TraineesEmptyState = ({
  onAddTrainee,
}: TraineesEmptyStateProps) => {
  return (
    <section
      aria-label="لا يوجد متدربون"
      className="flex min-h-[360px] w-full
                 flex-col items-center justify-center
                 rounded-lg border border-border
                 bg-white px-4 py-10
                 lg:min-h-[430px]"
    >
      <div className="flex flex-col items-center text-center">

        {/* Icon */}
        <div
          className="flex h-12 w-12 items-center
                     justify-center rounded-lg
                     bg-heading text-white"
        >
          <UsersRound size={25} aria-hidden="true" />
        </div>

        {/* Title */}
        <h2 className="mt-5 text-xl font-extrabold text-heading">
          لا يوجد متدربون بعد
        </h2>

        {/* Description */}
        <p className="mt-4 text-sm font-medium text-muted">
          أضف أول متدرب للبدء بإدارة الاشتراكات.
        </p>

        {/* Add Trainee Button */}
        <button
          type="button"
          onClick={onAddTrainee}
          className="mt-5 rounded-md bg-primary
                     px-5 py-3 text-sm font-medium
                     text-white transition-colors
                     hover:bg-primary-hover"
        >
          إضافة متدرب
        </button>

      </div>
    </section>
  );
};

export default TraineesEmptyState;