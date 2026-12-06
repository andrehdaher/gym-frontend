import { useState } from "react";
import type { ReactNode } from "react";

import { TraineesContext } from "./traineesContext";

import { mockTrainees } from "../constants/trainees";

import type {
  Trainee,
  NewTrainee,
} from "../types/trainee";

interface TraineesProviderProps {
  children: ReactNode;
}

const TraineesProvider = ({
  children,
}: TraineesProviderProps) => {
  const [trainees, setTrainees] =
    useState<Trainee[]>(mockTrainees);

  const addTrainee = (data: NewTrainee) => {
    const newTrainee: Trainee = {
      ...data,
      id: crypto.randomUUID(),
    };

    setTrainees((previous) => [
      newTrainee,
      ...previous,
    ]);
  };

  return (
    <TraineesContext.Provider
      value={{
        trainees,
        addTrainee,
      }}
    >
      {children}
    </TraineesContext.Provider>
  );
};

export default TraineesProvider;