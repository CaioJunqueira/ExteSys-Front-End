import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import DoneIconWhite from "../../assets/done-icon-white.svg";
import DeleteButton from "../../components/DeleteButton";
import CloseIconPurple from "../../assets/close-icon-purple.svg";
import ConfirmModal from "../../components/Modals/ConfirmModal";
import InfoModal from "../../components/Modals/InfoModal";
import DescriptionModal from "../../components/Modals/DescriptionModal";

import { useState } from "react";
import useFilteredProjects from "../../hooks/useFilteredProjects";
import TextModal from "../../components/Modals/TextModal";
import api from "../../services/axios";
import { useDispatch } from "react-redux";
import { setSelectedProject } from "../../store/slices/projectSlice";
import { useSelector } from "react-redux";

export default function ProjectProposals() {
  const { filteredProjects, handleFilterChange, reloadProjects } =
    useFilteredProjects("proposta");

  const { user } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  const [showApproveModal, setShowApproveModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [projectToHandle, setProjectToHandle] = useState(null);
  const [showApprovalSuccess, setShowApprovalSuccess] = useState(false);
  const [showApprovalError, setShowApprovalError] = useState(false);
  const [showRejectionSuccess, setShowRejectionSuccess] = useState(false);
  const [isConfirmLoading, setIsConfirmLoading] = useState(false);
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

  const openApproveModal = (project) => {
    setProjectToHandle(project);
    setShowApproveModal(true);
  };

  const openRejectModal = (project) => {
    dispatch(setSelectedProject(project));
    setShowRejectModal(true);
  };

  const handleConfirmApprove = async () => {
    try {
      if (!projectToHandle) return;
      setIsConfirmLoading(true);

      await api.patch(`/projects/${projectToHandle.project_id}/approve`, {
        creatorName: projectToHandle.creatorName,
        creatorEmail: projectToHandle.creatorEmail,
        project_theme: projectToHandle.project_theme,
      });

      await api.patch(`/projects/${projectToHandle.project_id}`, {
        responsibleTeacherEmail: user.email,
      });
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setShowApprovalError(true);
      }
    } finally {
      setShowApproveModal(false);
      setProjectToHandle(null);
      setShowApprovalSuccess(true);
      setIsConfirmLoading(false);
      reloadProjects();
    }
  };

  const handleConfirmReject = () => {
    setShowRejectModal(false);
    setShowRejectionSuccess(true);
    setProjectToHandle(null);
    reloadProjects();
  };

  const handleCancel = () => {
    setShowApproveModal(false);
    setShowRejectModal(false);
    setProjectToHandle(null);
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

      {showApproveModal && (
        <ConfirmModal
          title="Confirmar aprovação"
          text="Tem certeza de que deseja aprovar esta proposta de projeto? Isso o tornará responsável pelo projeto, e ele ficará disponível para todos os alunos."
          onConfirm={handleConfirmApprove}
          onCancel={handleCancel}
          isLoading={isConfirmLoading}
        />
      )}

      {showDescriptionModal && projectToDescribe && (
        <DescriptionModal closeModal={closeDescriptionModal}>
          {projectToDescribe.description}
        </DescriptionModal>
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
            onViewDescription={() => openDescriptionModal(project)}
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
