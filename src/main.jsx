import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route } from "react-router-dom";
import Mapping from "./Mapping.jsx";
import Setting from "./Setting.jsx";
import Home from "./Home.jsx";
import Login from "./Login.jsx";
import Notfount from "./Notfount.jsx";
import Exchange from "./Exchange.jsx";
import Layout from "./Layout.jsx";
import "./index.css";
import Queue from "../queue.jsx";
import Target from "./Target.jsx";
import Inprogress from "./Inprogress.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="Login" element={<Login />} />
          <Route path="Exchange" element={<Exchange />} />
          <Route path="Mapping" element={<Mapping />} />
          <Route path="Setting" element={<Setting />} />
          <Route path="Queue" element={<Queue />} />
          <Route path="Inprogress" element={<Inprogress/>}/>
          <Route path="Target/:id" element={<Target/>}/>
          <Route path="*" element={<Notfount />} />
        </Route>
      </Routes>
    </HashRouter>
  </StrictMode>
);