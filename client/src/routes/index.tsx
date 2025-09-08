import { useRoutes } from "react-router-dom";
import FeedPage from "../pages/feed";
import NotFoundPage from "@client/common/404";
import { publicRoutes } from "./public";
import { protectedRoutes } from "./protected";
import { useAuthContext } from "@client/context/AuthContext";
import { PostPage } from "@client/pages/post";

const commonRoutes = [
  {
    path: "/",
    element: <FeedPage />,
  },
  {
    path: "/posts/:id",
    element: <PostPage />,
  },
  {
    path: "/*",
    element: <NotFoundPage />,
  },
];

export function AppRoutes() {
  const auth = useAuthContext();
  const renderedRoutes = auth?.user ? protectedRoutes : publicRoutes;
  return <>{useRoutes([...renderedRoutes, ...commonRoutes])}</>;
}
