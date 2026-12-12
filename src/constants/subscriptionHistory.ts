import { purchase } from "../functions/currency";
import { formatLocalDate, subscriptionMonths } from "../functions/trainees";
import type { SubscriptionHistoryEntry, Trainee } from "../types/trainee";
import { subscriptionPackages } from "./subscriptionPackages";
import { mockTrainees } from "./trainees";

export function historyEntry(id: string, traineeId: string, packageType: Trainee["package"], startDate: string, expiryDate: string, snapshot = purchase(subscriptionPackages[packageType], "USD")): SubscriptionHistoryEntry {
  return { id, traineeId, package: packageType, ...snapshot, startDate, expiryDate };
}

function previousStart(end: string, packageType: Trainee["package"]) {
  const date = new Date(`${end}T00:00:00`);
  const month = date.getMonth() - subscriptionMonths[packageType];
  const lastDay = new Date(date.getFullYear(), month + 1, 0).getDate();
  return formatLocalDate(new Date(date.getFullYear(), month, Math.min(date.getDate(), lastDay)));
}

export const initialTrainees = mockTrainees.map((trainee) => ({
  ...trainee,
  purchase: purchase(subscriptionPackages[trainee.package], "USD"),
  startDate: trainee.startDate ?? previousStart(trainee.expiryDate, trainee.package),
}));

export const initialHistory = initialTrainees.flatMap((trainee, index) => {
  let end = trainee.expiryDate;
  const packages = ["monthly", "semiAnnual", "annual"] as const;
  return Array.from({ length: 6 + index % 3 }, (_, position) => {
    const packageType = position === 0 ? trainee.package : packages[(index + position) % packages.length];
    const start = position === 0 ? trainee.startDate : previousStart(end, packageType);
    const entry = historyEntry(`${trainee.id}-${position}`, trainee.id, packageType, start, end);
    end = start;
    return entry;
  });
});
