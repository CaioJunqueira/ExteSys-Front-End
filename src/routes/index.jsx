import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import AvailableProjects from "../pages/AvailableProjects";
import ProjectProposals from "../pages/ProjectProposals";
import ProjectSubmission from "../pages/ProjectSubmission";
import FinishedProjects from "../pages/FinishedProjects";
import Page404 from "../pages/Page404";

import MainLayout from "../layouts/MainLayout";
import SidebarLayout from "../layouts/SidebarLayout";

export default function MainRoute() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />

        {/* Páginas públicas */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />

        {/* Página Home: sidebar sem header */}
        <Route element={<SidebarLayout />}>
          <Route path="/home" element={<Home />} />
        </Route>

        {/* Outras páginas: sidebar + header */}
        <Route element={<MainLayout />}>
          <Route path="/project-submission" element={<ProjectSubmission />} />
          <Route path="/available-projects" element={<AvailableProjects />} />
          <Route path="/project-proposals" element={<ProjectProposals />} />
          <Route path="/finished-projects" element={<FinishedProjects />} />
        </Route>

        {/* Página 404 */}
        <Route path="*" element={<Page404 />} />
      </Routes>
    </BrowserRouter>
  );
}
