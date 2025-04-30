import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import DoneIconWhite from "../../assets/done-icon-white.svg";
import DeleteButton from "../../components/DeleteButton";
import CloseIconPurple from "../../assets/close-icon-purple.svg";

import useFilteredProjects from "../../hooks/useFilteredProjects";

export default function ProjectProposals() {
  const {
    filteredProjects,
    handleFilterChange,
  } = useFilteredProjects("proposta");
  return (
    <>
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
            <PurpleButton
              icon={DoneIconWhite}
              width="270px"
              height="38px"
              fontSize="13px"
            >
              Aprovar proposta de projeto
            </PurpleButton>
            <DeleteButton
              icon={CloseIconPurple}
              width="270px"
              height="38px"
              fontSize="13px"
              purple
            >
              Reprovar proposta de projeto
            </DeleteButton>
          </ProjectCard>
        ))}
      </MainContentWrapper>
    </>
  );
}
