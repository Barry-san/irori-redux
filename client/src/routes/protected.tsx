import DraftsPage from "@client/pages/drafts";
import ProfilePage from "@client/pages/profile";
import CreatePage from "@client/pages/write";
import { RouteObject } from "react-router-dom";

export const protectedRoutes: RouteObject[] = [
  {
    path: "/new",
    element: <CreatePage />,
  },
  {
    path: "/profile",
    element: <ProfilePage />,
  },
  {
    path: "/drafts/:id",
    element: <CreatePage />,
  },
  {
    path: "/drafts",
    element: <DraftsPage />,
  },
];
