import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import DoneIconWhite from "../../assets/done-icon-white.svg";
import DeleteButton from "../../components/DeleteButton";
import CloseIconPurple from "../../assets/close-icon-purple.svg";
import ConfirmModal from "../../components/Modals/ConfirmModal";

import { useState } from "react";
import useFilteredProjects from "../../hooks/useFilteredProjects";
import TextModal from "../../components/Modals/TextModal";

export default function ProjectProposals() {
  const { filteredProjects, handleFilterChange } =
    useFilteredProjects("proposta");

  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [projectToHandle, setProjectToHandle] = useState(null);

  const openApproveModal = (project) => {
    setProjectToHandle(project);
    setShowApproveModal(true);
  };

  const openRejectModal = (project) => {
    setProjectToHandle(project);
    setShowRejectModal(true);
  };

  const handleConfirmApprove = () => {
    console.log("Projeto aprovado:", projectToHandle.project_id);
    setShowApproveModal(false);
    setProjectToHandle(null);
    // Aqui você pode fazer uma requisição para atualizar o status do projeto
  };

  const handleConfirmReject = () => {
    console.log("Projeto reprovado:", projectToHandle.project_id);
    setShowRejectModal(false);
    setProjectToHandle(null);
    // Aqui você pode fazer uma requisição para rejeitar o projeto
  };

  const handleCancel = () => {
    setShowApproveModal(false);
    setShowRejectModal(false);
    setProjectToHandle(null);
  };

  return (
    <>
      {showApproveModal && (
        <ConfirmModal
          title="Confirmar aprovação"
          text="Tem certeza de que deseja aprovar esta proposta de projeto? Isso tornará o projeto disponível para os alunos."
          onConfirm={handleConfirmApprove}
          onCancel={handleCancel}
        />
      )}

      {showRejectModal && (
        <TextModal
          title="Confirmar reprovação"
          text="Justifique o motivo da reprovação da proposta de projeto. O aluno receberá uma notificação com o feedback."
          onConfirm={handleConfirmReject}
          onCancel={handleCancel}
        />
      )}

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
              onClick={() => openApproveModal(project)}
            >
              Aprovar proposta de projeto
            </PurpleButton>
            <DeleteButton
              icon={CloseIconPurple}
              width="270px"
              height="38px"
              fontSize="13px"
              purple
              onClick={() => openRejectModal(project)}
            >
              Reprovar proposta de projeto
            </DeleteButton>
          </ProjectCard>
        ))}
      </MainContentWrapper>
    </>
  );
}
