import Landing from "../pages/Landing";
import LoginPage from "../pages/auth/Login";
import SignUpPage from "../pages/auth/Signup";

export const publicRoutes = [
  {
    path: "/landing",
    element: <Landing />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/signup",
    element: <SignUpPage />,
  },
];
