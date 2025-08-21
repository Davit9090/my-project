import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import Layout from "./layouts/Layout";
import Home from "./pages/Home";
import TvShows from "./pages/TvShows.jsx";
import Movies from "./pages/Movies";
import Genres from "./pages/Genres.jsx";
import WatchLater from "./pages/WatchLater.jsx";
import Notfound from "./pages/Notfound";
import HelpPage from "./pages/Help.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "TvShows", element: <TvShows /> },
      { path: "Movies", element: <Movies /> },
      { path: "Genres", element: <Genres genre="Genres" /> },
      { path: "WatchLater", element: <WatchLater /> },
      { path: "HelpPage", element: <HelpPage /> },
      { path: "*", element: <Notfound /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
