import logo from "./logo.svg";
import "./App.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Dashbord from "./components/Dashbord";
import Navbar from "./components/Navbar";
import Mocktest from "./components/Mocktest";
import Courses from "./components/Courses";
import Reports from "./components/Reports";
import Notfound from "./components/Notfound";

const router = createBrowserRouter(
  [
  {
    path: "/",
    element: <div>
      <Navbar/>
      <Home />
    </div>,
  },
  

  {
    path: "/about",
    element: <div>
      <Navbar/>
      <About />
    </div>,
  },
  {
    path: "/dashbord",
    element: <div>
      <Navbar/>
      <Dashbord />
    </div>,
    children: [
      {
        path: "courses",
        element: <Courses />,
      },
      {
        path: "mock-test",
        element: <Mocktest />,
      },
      {
        path: "reports",
        element: <Reports />,
      },
    ],
  },
  {
    path: "*",
    element: <div>
      <Navbar/>
      <Notfound />
    </div>,
  }
]
);

function App() {
  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
