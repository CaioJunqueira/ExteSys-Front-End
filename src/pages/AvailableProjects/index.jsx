import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import DeleteButton from "../../components/DeleteButton";
import QuestionMarkIcon from "../../assets/question-mark-icon-white.svg";
import EditProjectIcon from "../../assets/edit-icon-white.svg";
import TrashCanIcon from "../../assets/trash-icon-red.svg";
import DoneIconPurple from "../../assets/done-icon-purple.svg";
import PopUpEditProject from "../../components/PopUpEditProject";
import InfoModal from "../../components/Modals/InfoModal";
import ConfirmModal from "../../components/Modals/ConfirmModal";

import { useSelector } from "react-redux";
import { useState } from "react";
import useFilteredProjects from "../../hooks/useFilteredProjects";
import { useDispatch } from "react-redux";
import { setSelectedProject } from "../../store/slices/projectSlice";
import api from "../../services/axios";
import DescriptionModal from "../../components/Modals/DescriptionModal";

export default function AvailableProjects() {
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showEditSuccess, setShowEditSuccess] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [showInterestModal, setShowInterestModal] = useState(false);
  const [projectToShowInterest, setProjectToShowInterest] = useState(null);
  const [showFinishProjectModal, setShowFinishProjectModal] = useState(false);
  const [projectToFinish, setProjectToFinish] = useState(null);
  const [showFinishSuccess, setShowFinishSuccess] = useState(false);
  const [showInterestSuccess, setShowInterestSuccess] = useState(false);
  const [isConfirmLoading, setIsConfirmLoading] = useState(false);
  const [showDescriptionModal, setShowDescriptionModal] = useState(false);
  const [projectToDescribe, setProjectToDescribe] = useState(null);

  const dispatch = useDispatch();
  const { role, user } = useSelector((state) => state.auth);

  const { filteredProjects, handleFilterChange, reloadProjects } =
    useFilteredProjects("disponível");

  const openDescriptionModal = (project) => {
    setProjectToDescribe(project);
    setShowDescriptionModal(true);
  };

  const closeDescriptionModal = () => {
    setProjectToDescribe(null);
    setShowDescriptionModal(false);
  };

  const handleEditSuccess = () => {
    closeEditProjectModal();
    setShowEditSuccess(true);
    reloadProjects();
    setTimeout(() => setShowEditSuccess(false), 2500);
  };

  const openEditProjectModal = (project) => {
    dispatch(setSelectedProject(project));
    setShowEditProjectModal(true);
  };
  const closeEditProjectModal = () => setShowEditProjectModal(false);

  const openFinishModal = (project) => {
    setProjectToFinish(project);
    setShowFinishProjectModal(true);
  };

  const handleConfirmFinish = async () => {
    if (!projectToFinish) return;

    setIsConfirmLoading(true);
    try {
      const data = {
        status: "finalizado",
      };

      await api.patch(`/projects/${projectToFinish.project_id}`, data);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        console.error("Erro ao finalizar o projeto:", error);
      }
    } finally {
      setShowFinishProjectModal(false);
      setProjectToFinish(null);
      setIsConfirmLoading(false);
      setShowFinishSuccess(true);
      reloadProjects();
    }
  };

  const handleCancelFinish = () => {
    setShowFinishProjectModal(false);
    setProjectToFinish(null);
  };

  const openDeleteModal = (project) => {
    setProjectToDelete(project);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;

    setIsConfirmLoading(true);

    try {
      await api.delete(`/projects/removeOne/${projectToDelete.project_id}`);
      reloadProjects();
    } catch (error) {
      console.error("Erro ao excluir o projeto:", error);
    } finally {
      setShowDeleteModal(false);
      setProjectToDelete(null);
      setShowDeleteSuccess(true);
      setIsConfirmLoading(false);
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setProjectToDelete(null);
  };

  const openInterestModal = (project) => {
    setProjectToShowInterest(project);
    setShowInterestModal(true);
  };

  const handleConfirmInterest = async () => {
    if (!projectToShowInterest) return;

    setIsConfirmLoading(true);
    try {
      console.log(
        `O Aluno ${user.name}, com email: ${user.email} demonstrou interesse pelo projeto: ${projectToShowInterest.project_id}`
      );
      await api.post(`/projects/${projectToShowInterest.project_id}/interest`, {
        name: user.name,
        email: user.email,
      });
    } catch (err) {
      console.error("Erro ao demonstrar interesse:", err);
    } finally {
      setShowInterestSuccess(true);
      setProjectToShowInterest(null);
      setIsConfirmLoading(false);
      setShowInterestModal(false);
      setTimeout(() => setShowInterestSuccess(false), 2500);
    }
  };

  const handleCancelInterest = () => {
    setShowInterestModal(false);
    setProjectToShowInterest(null);
  };

  return (
    <>
      {showInterestSuccess && (
        <InfoModal
          title="Interesse enviado com sucesso!"
          text="O professor responsável receberá seu e‑mail em breve."
          closeModal={() => setShowInterestSuccess(false)}
          duration={2500}
        />
      )}

      {showEditSuccess && (
        <InfoModal
          title="Dados do projeto atualizados com sucesso!"
          closeModal={() => setShowEditSuccess(false)}
          duration={2500}
        />
      )}

      {showFinishSuccess && (
        <InfoModal
          title="Projeto finalizado com sucesso!"
          closeModal={() => setShowFinishSuccess(false)}
          duration={2500}
        />
      )}

      {showDeleteSuccess && (
        <InfoModal
          title="Projeto excluido com sucesso!"
          closeModal={() => setShowDeleteSuccess(false)}
          duration={2500}
        />
      )}

      {showDescriptionModal && projectToDescribe && (
        <DescriptionModal closeModal={closeDescriptionModal}>
          {projectToDescribe.description}
        </DescriptionModal>
      )}

      {showEditProjectModal && (
        <PopUpEditProject
          closeModal={closeEditProjectModal}
          onSuccess={handleEditSuccess}
        />
      )}

      {showFinishProjectModal && (
        <ConfirmModal
          title="Confirmar finalização do projeto"
          text="Tem certeza de que deseja finalizar este projeto? Essa ação é permanente e não poderá ser desfeita."
          onConfirm={handleConfirmFinish}
          onCancel={handleCancelFinish}
          isLoading={isConfirmLoading}
        />
      )}

      {showDeleteModal && (
        <ConfirmModal
          title="Confirmar exclusão do projeto"
          text="Tem certeza de que deseja excluir este projeto? Essa ação é permanente e não poderá ser desfeita."
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
          isLoading={isConfirmLoading}
        />
      )}

      {showInterestModal && (
        <ConfirmModal
          title="Deseja demonstrar interesse neste projeto?"
          text="Após confirmar, sua solicitação será enviada ao professor responsável."
          onConfirm={handleConfirmInterest}
          onCancel={handleCancelInterest}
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
            {role === "student" && (
              <PurpleButton
                icon={QuestionMarkIcon}
                width="270px"
                height="38px"
                fontSize="13px"
                onClick={() => openInterestModal(project)}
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
                  onClick={() => openEditProjectModal(project)}
                >
                  Editar dados do projeto
                </PurpleButton>

                <DeleteButton
                  icon={DoneIconPurple}
                  width="270px"
                  height="38px"
                  fontSize="13px"
                  purple
                  border
                  onClick={() => openFinishModal(project)}
                >
                  Definir como finalizado
                </DeleteButton>

                <DeleteButton
                  icon={TrashCanIcon}
                  width="270px"
                  height="38px"
                  fontSize="13px"
                  onClick={() => openDeleteModal(project)}
                >
                  Excluir projeto
                </DeleteButton>
              </>
            )}
          </ProjectCard>
        ))}
      </MainContentWrapper>
    </>
  );
}
