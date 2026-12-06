import { createContext } from "react";

import type {
  Trainee,
  NewTrainee,
} from "../types/trainee";

interface TraineesContextData {
  trainees: Trainee[];
  addTrainee: (trainee: NewTrainee) => void;
}

export const TraineesContext =
  createContext<TraineesContextData | null>(null);