import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Graves from "./pages/Graves";
import Burials from "./pages/Burials";
import Visitors from "./pages/Visitors";
import Staff from "./pages/Staff";
import Payments from "./pages/Payments";
import Reports from "./pages/Reports";
import Cameras from "./components/Cameras";


function App(){

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Login />}
        />


        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/graves"
          element={<Graves />}
        />

        <Route path="/burials" element={<Burials />} />

        <Route path="/visitors" element={<Visitors />} />

        <Route path="/staff" element={<Staff />} />

        <Route path="/payments" element={<Payments />} />

        <Route path="/reports" element={<Reports />} />

        <Route path="/cameras" element={<Cameras />} />

      </Routes>


    </BrowserRouter>

  );

}


export default App;