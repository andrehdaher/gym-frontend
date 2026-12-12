import { createContext } from "react";

import type { Trainee, NewTrainee, TraineePersonalData, SubscriptionHistoryEntry } from "../types/trainee";

interface TraineesContextData {
  trainees: Trainee[];
  history: SubscriptionHistoryEntry[];
  updateTrainee: (id: string, data: TraineePersonalData) => void;
  addTrainee: (trainee: NewTrainee) => void;
  renewTrainee: (id: string, packageType: Trainee["package"], startDate: string, expiryDate: string) => void;
}

export const TraineesContext = createContext<TraineesContextData | null>(null);
