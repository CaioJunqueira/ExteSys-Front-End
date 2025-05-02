import MainContentWrapper from "../../components/MainContentWrapper";
import FinishedProjectCard from "../../components/FinishedProjectCard";

import useFilteredProjects from "../../hooks/useFilteredProjects";

export default function FinishedProjects() {
  const {
    filteredProjects,
    handleFilterChange,
    reloadProjects,
  } = useFilteredProjects("finalizado");

  return (
    <>
      <MainContentWrapper columnContent onFilterSelect={handleFilterChange}>
        {filteredProjects.map((project) => (
          <FinishedProjectCard
            key={project.project_id}
            tema={project.project_theme}
            areaDeAtuacao={project.project_area}
            vagasDisponiveis={project.available_vacancies}
            cargaHoraria={project.workload}
            periodicidade={project.periodicity}
            publicoAlvo={project.target_audience}
            docenteResponsavel={project.responsible_teacher}
          />
        ))}
      </MainContentWrapper>
    </>
  );
}
