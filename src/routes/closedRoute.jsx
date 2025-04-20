import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/lib/integration/react";
import { store, persistor } from "../store";
import PrivateRoute from "./privateRoute";

import Home from "../pages/Home";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import AvailableProjects from "../pages/AvailableProjects";
import ProjectProposals from "../pages/ProjectProposals";
import ProjectSubmission from "../pages/ProjectSubmission";
import FinishedProjects from "../pages/FinishedProjects";
import Page404 from "../pages/Page404";

export default function MainRoute() {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />

            {/* Páginas de autenticação */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />

            {/* Rotas protegidas para admin */}
            <Route element={<PrivateRoute requireAdmin />}>
              <Route path="/home" element={<Home />} />
              <Route
                path="/project-submission"
                element={<ProjectSubmission />}
              />
              <Route
                path="/available-projects"
                element={<AvailableProjects />}
              />
              <Route path="/project-proposals" element={<ProjectProposals />} />
              <Route path="/finished-projects" element={<FinishedProjects />} />
            </Route>

            {/* Rotas protegidas para professor */}

            <Route element={<PrivateRoute requireTeacher />}>
              <Route path="/home" element={<Home />} />
              <Route
                path="/project-submission"
                element={<ProjectSubmission />}
              />
              <Route
                path="/available-projects"
                element={<AvailableProjects />}
              />
              <Route path="/project-proposals" element={<ProjectProposals />} />
              <Route path="/finished-projects" element={<FinishedProjects />} />
            </Route>

            {/* Rotas protegidas para aluno */}

            <Route element={<PrivateRoute requireStudent />}>
              <Route path="/home" element={<Home />} />
              <Route
                path="/project-submission"
                element={<ProjectSubmission />}
              />
              <Route
                path="/available-projects"
                element={<AvailableProjects />}
              />
            </Route>

            {/* Página 404 */}
            <Route path="*" element={<Page404 />} />
          </Routes>
        </BrowserRouter>
      </PersistGate>
    </Provider>
  );
}
