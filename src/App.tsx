import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import ErrorPage from "./routes/error/ErrorPage";
import OverView from "./routes/overView/OverView";
import ProfileView from "./routes/profileView/ProfileView";
import DetailView from "./routes/detailView/DetailView";
import Layout from "./components/layout/Layout";
import { UserNameProvider } from "./context/UserNameProvider";

const router = createBrowserRouter(
  [
    { path: "/", element: <Navigate to="/devboards" replace /> },
    {
      path: "/devboards",
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          index: true,
          element: <Navigate to="boards" replace />,
        },
        {
          path: "boards",
          children: [
            {
              index: true,
              element: <OverView />,
            },
            { path: ":boardId", element: <DetailView /> },
          ],
        },
        { path: "profile", element: <ProfileView /> },
      ],
    },
  ],
  { basename: import.meta.env.DEV ? "/" : import.meta.env.BASE_URL },
);

function App() {
  return (
    <UserNameProvider>
      <RouterProvider router={router} />
    </UserNameProvider>
  );
}

export default App;
