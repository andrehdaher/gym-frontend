import useSettings from "../hooks/useSettings";
import { purchase } from "../functions/currency";
import { useState } from "react";
import type { ReactNode } from "react";

import { TraineesContext } from "./traineesContext";

import { initialTrainees, initialHistory, historyEntry } from "../constants/subscriptionHistory";

import type { Trainee, NewTrainee, TraineePersonalData } from "../types/trainee";

interface TraineesProviderProps {
  children: ReactNode;
}

const TraineesProvider = ({ children }: TraineesProviderProps) => {
  const { packages, general } = useSettings();
  const [trainees, setTrainees] = useState<Trainee[]>(initialTrainees);
  const [history, setHistory] = useState(initialHistory);

  const updateTrainee = (id: string, { name, phone }: TraineePersonalData) => {
    setTrainees((previous) => previous.map((item) => item.id === id ? { ...item, name, phone } : item));
  };

  const addTrainee = (data: NewTrainee) => {
    if (!packages[data.package].isActive) return;
    const snapshot = purchase(packages[data.package], general.currency);
    const newTrainee: Trainee = {
      ...data,
      purchase: snapshot,
      id: crypto.randomUUID(),
    };

    setTrainees((previous) => [newTrainee, ...previous]);
    const entry = historyEntry(crypto.randomUUID(), newTrainee.id, data.package, data.startDate, data.expiryDate, snapshot);
    setHistory((previous) => [entry, ...previous]);
  };
  const renewTrainee = (id: string, packageType: Trainee["package"], startDate: string, expiryDate: string) => {
    if (!packages[packageType].isActive || !trainees.some((item) => item.id === id)) return;
    const snapshot = purchase(packages[packageType], general.currency);
    const entry = historyEntry(crypto.randomUUID(), id, packageType, startDate, expiryDate, snapshot);
    setHistory((previous) => [entry, ...previous]);
    setTrainees((previous) => previous.map((trainee) => trainee.id === id
      ? { ...trainee, purchase: snapshot, package: packageType, startDate, expiryDate, status: "active" }
      : trainee));
  };

  return (
    <TraineesContext.Provider
      value={{
        trainees,
        history,
        updateTrainee,
        addTrainee,
        renewTrainee,
      }}
    >
      {children}
    </TraineesContext.Provider>
  );
};

export default TraineesProvider;
