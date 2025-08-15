import { RouteObject, useRoutes } from "react-router-dom";
import Landing from "../pages/Landing";
import LoginPage from "../pages/auth/Login";
import SignUpPage from "../pages/auth/Signup";

const publicRoutes: RouteObject[] = [
  { path: "/login", element: <LoginPage /> },
  {
    path: "/signup",
    element: <SignUpPage />,
  },

  {
    path: "/",
    element: <Landing />,
  },
];

export function AppRoutes() {
  return <>{useRoutes(publicRoutes)}</>;
}
// export const routes = useRoutes(publicRoutes);
