import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";
import { store, persistor } from "../store";
import RoleRoute from "./roleRoute";
import PrivateRoute from "./privateRoute";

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
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />

            <Route element={<PrivateRoute />}>
              {/* páginas que TODOS os usuários veem */}
              <Route
                element={
                  <RoleRoute allowedRoles={["student", "admin", "teacher"]} />
                }
              >
                <Route element={<SidebarLayout />}>
                  <Route path="/home" element={<Home />} />
                </Route>
                <Route element={<MainLayout />}>
                  <Route
                    path="/project-submission"
                    element={<ProjectSubmission />}
                  />
                  <Route
                    path="/available-projects"
                    element={<AvailableProjects />}
                  />
                </Route>
              </Route>

              {/* páginas só de Admin e Teacher */}
              <Route
                element={<RoleRoute allowedRoles={["admin", "teacher"]} />}
              >
                <Route element={<MainLayout />}>
                  <Route
                    path="/project-proposals"
                    element={<ProjectProposals />}
                  />
                  <Route
                    path="/finished-projects"
                    element={<FinishedProjects />}
                  />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<Page404 />} />
          </Routes>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}
