import type { Trainee } from "../types/trainee";

const getDate = (days: number): string => {
  const date = new Date();

  date.setDate(date.getDate() + days);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const mockTrainees: Trainee[] = [
  // {
  //   id: "1",
  //   name: "أحمد محمد",
  //   phone: "0965555555",
  //   package: "monthly",
  //   status: "expiring",
  //   expiryDate: getDate(3),
  // },
  // {
  //   id: "2",
  //   name: "سارة خالد",
  //   phone: "0954444444",
  //   package: "annual",
  //   status: "active",
  //   expiryDate: getDate(120),
  // },
  // {
  //   id: "3",
  //   name: "محمد علي",
  //   phone: "0935555555",
  //   package: "monthly",
  //   status: "expired",
  //   expiryDate: getDate(-2),
  // },
  // {
  //   id: "4",
  //   name: "خالد أحمد",
  //   phone: "0993333333",
  //   package: "semiAnnual",
  //   status: "active",
  //   expiryDate: getDate(60),
  // },
  // {
  //   id: "5",
  //   name: "علي محمود",
  //   phone: "0982222222",
  //   package: "monthly",
  //   status: "expiring",
  //   expiryDate: getDate(5),
  // },
  // {
  //   id: "6",
  //   name: "نور حسن",
  //   phone: "0942222222",
  //   package: "annual",
  //   status: "active",
  //   expiryDate: getDate(200),
  // },
  // {
  //   id: "7",
  //   name: "رامي جمال",
  //   phone: "0991111111",
  //   package: "monthly",
  //   status: "expired",
  //   expiryDate: getDate(-10),
  // },
  // {
  //   id: "8",
  //   name: "يوسف إبراهيم",
  //   phone: "0932222222",
  //   package: "semiAnnual",
  //   status: "active",
  //   expiryDate: getDate(90),
  // },
  // {
  //   id: "9",
  //   name: "عمر خالد",
  //   phone: "0963333333",
  //   package: "monthly",
  //   status: "expiring",
  //   expiryDate: getDate(7),
  // },
  // {
  //   id: "10",
  //   name: "محمود حسن",
  //   phone: "0956666666",
  //   package: "annual",
  //   status: "active",
  //   expiryDate: getDate(300),
  // },
];
