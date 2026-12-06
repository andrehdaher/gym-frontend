import Dashboard from "./pages/Dashboard/Dashboard";
import Trainees from "./pages/Trainees/Trainees";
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
    path: "/settings",
    component: Settings,
  },
];
