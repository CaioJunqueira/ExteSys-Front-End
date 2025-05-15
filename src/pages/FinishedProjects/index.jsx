import MainContentWrapper from "../../components/MainContentWrapper";
import FinishedProjectCard from "../../components/FinishedProjectCard";
import DescriptionModal from "../../components/Modals/DescriptionModal";

import useFilteredProjects from "../../hooks/useFilteredProjects";
import { useState } from "react";

export default function FinishedProjects() {
  const [showDescriptionModal, setShowDescriptionModal] = useState(false);
  const [projectToDescribe, setProjectToDescribe] = useState(null);

  const openDescriptionModal = (project) => {
    setProjectToDescribe(project);
    setShowDescriptionModal(true);
  };

  const closeDescriptionModal = () => {
    setProjectToDescribe(null);
    setShowDescriptionModal(false);
  };
  const { filteredProjects, handleFilterChange } =
    useFilteredProjects("finalizado");

  return (
    <>
      {showDescriptionModal && projectToDescribe && (
        <DescriptionModal closeModal={closeDescriptionModal}>
          {projectToDescribe.description}
        </DescriptionModal>
      )}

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
            onViewDescription={() => openDescriptionModal(project)}
          />
        ))}
      </MainContentWrapper>
    </>
  );
}
