import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import About from "./pages/About";
import Home from "./pages/Home";
import HospitalWebsite from "./pages/Hospital";
import Level from "./pages/Level"
import Login from "./pages/Login"
import PrivateRoute from "./pages/PrivateRoute";
import App from "./pages/App";

const root = ReactDOM.createRoot(document.querySelector("#application")!);
root.render(
    <BrowserRouter>
      <Routes>
        {/*<Route path="/about" element={<App Component={About}/>}/>*/}
        <Route path="/login" element={<Login/>}/>
        <Route path="/" element={<PrivateRoute />}>
            <Route path="/hospital" element={<App Component={HospitalWebsite}/>}/>
            <Route path="/level" element={<App Component={Level} />}/>
            <Route path="/" element={<App Component={Home}/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
);