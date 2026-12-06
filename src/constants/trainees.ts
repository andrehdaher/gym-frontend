import type { Trainee } from "../types/trainee";

export const mockTrainees: Trainee[] = [
  {
    id: "1",
    name: "أحمد محمد",
    phone: "0965555555",
    package: "monthly",
    status: "expiring",
    expiryDate: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().split("T")[0],

  },

  // {
  //   id: "2",
  //   name: "سارة خالد",
  //   phone: "0954444444",
  //   package: "annual",
  //   status: "active",
  // },
  // {
  //   id: "3",
  //   name: "محمد علي",
  //   phone: "0935555555",
  //   package: "monthly",
  //   status: "expired",
  // },
  // {
  //   id: "4",
  //   name: "خالد أحمد",
  //   phone: "0993333333",
  //   package: "semiAnnual",
  //   status: "active",
  // },
  // {
  //   id: "5",
  //   name: "علي محمود",
  //   phone: "0982222222",
  //   package: "monthly",
  //   status: "expiring",
  // },
  // {
  //   id: "6",
  //   name: "نور حسن",
  //   phone: "0942222222",
  //   package: "annual",
  //   status: "active",
  // },
  // // {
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
