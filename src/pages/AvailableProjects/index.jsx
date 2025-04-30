import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import DeleteButton from "../../components/DeleteButton";
import QuestionMarkIcon from "../../assets/question-mark-icon-white.svg";
import EditProjectIcon from "../../assets/edit-icon-white.svg";
import TrashCanIcon from "../../assets/trash-icon-red.svg";

import { useSelector } from "react-redux";
import useFilteredProjects from "../../hooks/useFilteredProjects";

export default function AvailableProjects() {
  const { role } = useSelector((state) => state.auth);
  const {
    filteredProjects,
    handleFilterChange,
  } = useFilteredProjects("disponível");

  return (
    <MainContentWrapper onFilterSelect={handleFilterChange}>
      {filteredProjects.map((project) => (
        <ProjectCard
          key={project.project_id}
          tema={project.project_theme}
          areaDeAtuacao={project.project_area}
          vagasDisponiveis={project.available_vacancies}
          cargaHoraria={project.workload}
          periodicidade={project.periodicity}
          publicoAlvo={project.target_audience}
          docenteResponsavel={project.responsible_teacher}
        >
          {role === "student" && (
            <PurpleButton
              icon={QuestionMarkIcon}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Demonstrar interesse
            </PurpleButton>
          )}

          {(role === "teacher" || role === "admin") && (
            <>
              <PurpleButton
                icon={EditProjectIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Editar dados do projeto
              </PurpleButton>

              <DeleteButton
                icon={TrashCanIcon}
                width="270px"
                height="38px"
                fontSize="13px"
              >
                Excluir projeto
              </DeleteButton>
            </>
          )}
        </ProjectCard>
      ))}
    </MainContentWrapper>
  );
}
