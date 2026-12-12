import Dashboard from "./pages/Dashboard/Dashboard";
import Trainees from "./pages/Trainees/Trainees";
import TraineeProfile from "./pages/Trainees/TraineeProfile";
import Settings from "./pages/Settings/Settings";

export const routesConfig = [
  {
    path: "/dashboard",
    component: Dashboard,
  },
  {
    path: "/trainees",
    component: Trainees,
  },
  {
    path: "/trainees/:id",
    component: TraineeProfile,
  },
  {
    path: "/settings",
    component: Settings,
  },
];
