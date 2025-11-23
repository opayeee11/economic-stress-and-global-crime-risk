import { useContext } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { UserContext } from "../../context/NewContext.jsx";
import Login from "../components/auth/login";
import Register from "../components/auth/register.jsx";
import ACSGlobal from "../components/pages/ACSGlobal.jsx";
import ACSIndividual from "../components/pages/ACSIndividual.jsx";
import FrontPage from "../components/pages/FrontPage.jsx";
import HomePage from "../components/pages/HomePage.jsx";
import MoralGoals from "../components/pages/MoralGoals.jsx";
import SupportPage from "../components/pages/SupportPage.jsx";
import PrivateRoute from "./PrivateRoutes.jsx";

function AllRoutes() {
  const { user, loading } = useContext(UserContext);

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* FIXED ROOT ROUTE */}
        <Route
          path="/"
          element={user ? <Navigate to="/home" replace /> : <FrontPage />}
        />
        <Route path="/support" element={<SupportPage />} />
        <Route path="/goals" element={<MoralGoals />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<PrivateRoute />}>
          <Route path="/home" element={<HomePage />} />
          <Route path="/acs-global" element={<ACSGlobal />} />
          <Route path="/acs" element={<ACSIndividual />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AllRoutes;
