import MainContentWrapper from "../../components/MainContentWrapper";
import ProposalCard from "../../components/ProposalCard";
import PurpleButton from "../../components/PurpleButton";
import DoneIconWhite from "../../assets/done-icon-white.svg";
import DeleteButton from "../../components/DeleteButton";
import CloseIconPurple from "../../assets/close-icon-purple.svg";
import InfoModal from "../../components/Modals/InfoModal";
import PopUpEditProject from "../../components/PopUpEditProject";

import { useState } from "react";
import useFilteredProjects from "../../hooks/useFilteredProjects";
import TextModal from "../../components/Modals/TextModal";
import { useDispatch } from "react-redux";
import { setSelectedProject } from "../../store/slices/projectSlice";
import { useSelector } from "react-redux";

export default function ProjectProposals() {
  const { filteredProjects, handleFilterChange, reloadProjects } =
    useFilteredProjects("proposta");

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const [showRejectModal, setShowRejectModal] = useState(false);
  const [projectToHandle, setProjectToHandle] = useState(null);
  const [showApprovalSuccess, setShowApprovalSuccess] = useState(false);
  const [showApprovalError, setShowApprovalError] = useState(false);
  const [showRejectionSuccess, setShowRejectionSuccess] = useState(false);
  const [isConfirmLoading, setIsConfirmLoading] = useState(false);
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showEditSuccess, setShowEditSuccess] = useState(false);

  const openRejectModal = (project) => {
    dispatch(setSelectedProject(project));
    setShowRejectModal(true);
  };

  const handleConfirmReject = () => {
    setShowRejectModal(false);
    setShowRejectionSuccess(true);
    setProjectToHandle(null);
    reloadProjects();
  };

  const handleCancel = () => {
    setShowRejectModal(false);
    setProjectToHandle(null);
  };

  const openEditProjectModal = (project) => {
    dispatch(setSelectedProject(project));
    setShowEditProjectModal(true);
  };
  const closeEditProjectModal = () => setShowEditProjectModal(false);

  const handleEditSuccess = () => {
    closeEditProjectModal();
    setShowEditSuccess(true);
    reloadProjects();
    setTimeout(() => setShowEditSuccess(false), 2500);
  };

  return (
    <>
      {showApprovalSuccess && (
        <InfoModal
          title="Proposta de projeto aprovada com sucesso!"
          text="O projeto agora está disponível para os alunos."
          closeModal={() => setShowApprovalSuccess(false)}
          duration={2500}
        />
      )}

      {showRejectionSuccess && (
        <InfoModal
          title="Proposta de projeto reprovada com sucesso!"
          text="O aluno receberá um e-mail com o feedback."
          closeModal={() => setShowRejectionSuccess(false)}
          duration={2500}
        />
      )}

      {showApprovalError && (
        <InfoModal
          title="Erro ao aprovar projeto!"
          text="Tente novamente mais tarde."
          error
          closeModal={() => setShowApprovalError(false)}
          duration={2500}
        />
      )}

      {showRejectModal && (
        <TextModal
          title="Confirmar reprovação"
          text="Justifique o motivo da reprovação da proposta de projeto. O aluno receberá uma notificação com o feedback."
          onConfirm={handleConfirmReject}
          onCancel={handleCancel}
          isLoading={isConfirmLoading}
        />
      )}

      {showEditProjectModal && (
        <PopUpEditProject
          closeModal={closeEditProjectModal}
          onSuccess={handleEditSuccess}
          isApproval={true}
        />
      )}

      {showEditSuccess && (
        <InfoModal
          title="Proposta de projeto aprovada com sucesso!"
          text="O projeto agora está disponível para os alunos."
          closeModal={() => setShowEditSuccess(false)}
          duration={2500}
        />
      )}

      <MainContentWrapper onFilterSelect={handleFilterChange}>
        {filteredProjects.map((project) => (
          <ProposalCard
            key={project.project_id}
            tema={project.project_theme}
            areaDeAtuacao={project.project_area}
            vagasDisponiveis={project.available_vacancies}
            cargaHoraria={project.workload}
            periodicidade={project.periodicity}
            publicoAlvo={project.target_audience}
            docenteResponsavel={project.responsible_teacher}
            descricao={project.description}
          >
            <PurpleButton
              icon={DoneIconWhite}
              width="270px"
              height="38px"
              fontSize="13px"
              onClick={() => openEditProjectModal(project)}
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
          </ProposalCard>
        ))}
      </MainContentWrapper>
    </>
  );
}
