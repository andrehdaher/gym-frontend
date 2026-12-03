import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router";

import MainLayout from "./components/layout/MainLayout";
import Login from "./pages/Login/Login";

import { routesConfig } from "./routesConfig";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />

        {/* Dashboard Routes */}
        <Route element={<MainLayout />}>

          <Route
            index
            element={<Navigate to="/dashboard" replace />}
          />

          {routesConfig.map(({ path, component: Component }) => (
            <Route
              key={path}
              path={path}
              element={<Component />}
            />
          ))}

          <Route
            path="*"
            element={<h1>الصفحة غير موجودة</h1>}
          />

        </Route>

      </Routes>
    </BrowserRouter>
  );
};

export default App;