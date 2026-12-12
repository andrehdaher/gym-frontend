import SettingsProvider from "./context/SettingsProvider";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router";
import TraineesProvider from "./context/TraineesProvider";
import { ToastProvider } from "./components/common/Toast";

import MainLayout from "./components/layout/MainLayout";
import Login from "./pages/Login/Login";

import { routesConfig } from "./routesConfig";

const router = createBrowserRouter([
  { path: "/login", Component: Login },
  {
    Component: MainLayout,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      ...routesConfig.map(({ path, component }) => ({ path, Component: component })),
      { path: "*", element: <h1>الصفحة غير موجودة</h1> },
    ],
  },
]);

const App = () => {
  return (
    <SettingsProvider>
      <TraineesProvider>
        <ToastProvider>
          <RouterProvider router={router} />
        </ToastProvider>
      </TraineesProvider>
    </SettingsProvider>
  );
};

export default App;
