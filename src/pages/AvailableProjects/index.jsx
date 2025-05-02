import MainContentWrapper from "../../components/MainContentWrapper";
import ProjectCard from "../../components/ProjectCard";
import PurpleButton from "../../components/PurpleButton";
import DeleteButton from "../../components/DeleteButton";
import QuestionMarkIcon from "../../assets/question-mark-icon-white.svg";
import EditProjectIcon from "../../assets/edit-icon-white.svg";
import TrashCanIcon from "../../assets/trash-icon-red.svg";
import PopUpEditProject from "../../components/PopUpEditProject";
import InfoModal from "../../components/Modals/InfoModal";
import ConfirmModal from "../../components/Modals/ConfirmModal";

import { useSelector } from "react-redux";
import { useState } from "react";
import useFilteredProjects from "../../hooks/useFilteredProjects";
import { useDispatch } from "react-redux";
import { setSelectedProject } from "../../store/slices/projectSlice";
import api from "../../services/axios";

export default function AvailableProjects() {
  const [showEditProjectModal, setShowEditProjectModal] = useState(false);
  const [showEditSuccess, setShowEditSuccess] = useState(false);
  const [showDeleteSuccess, setShowDeleteSuccess] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [projectToDelete, setProjectToDelete] = useState(null);
  const [showInterestModal, setShowInterestModal] = useState(false);
  const [projectToShowInterest, setProjectToShowInterest] = useState(null);

  const dispatch = useDispatch();
  const { role } = useSelector((state) => state.auth);
  const { filteredProjects, handleFilterChange, reloadProjects } =
    useFilteredProjects("disponível");

  const handleEditSuccess = () => {
    closeEditProjectModal();
    setShowEditSuccess(true);
    reloadProjects(); // Recarrega os projetos após a edição
    setTimeout(() => setShowEditSuccess(false), 2500);
  };

  const openEditProjectModal = (project) => {
    dispatch(setSelectedProject(project));
    setShowEditProjectModal(true);
  };
  const closeEditProjectModal = () => setShowEditProjectModal(false);

  const openDeleteModal = (project) => {
    setProjectToDelete(project);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async () => {
    if (!projectToDelete) return;

    try {
      await api.delete(`/projects/removeOne/${projectToDelete.project_id}`);
      reloadProjects();
    } catch (error) {
      console.error("Erro ao excluir o projeto:", error);
    } finally {
      setShowDeleteModal(false);
      setProjectToDelete(null);
      setShowDeleteSuccess(true);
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

  const handleConfirmInterest = () => {
    console.log(
      "Demonstrou interesse pelo projeto ID:",
      projectToShowInterest.project_id
    );
    setShowInterestModal(false);
    setProjectToShowInterest(null);
    // Aqui você pode fazer uma requisição POST para registrar o interesse
  };

  const handleCancelInterest = () => {
    setShowInterestModal(false);
    setProjectToShowInterest(null);
  };

  return (
    <>
      {showDeleteSuccess && (
        <InfoModal
          title="Projeto excluido com sucesso!"
          closeModal={() => setShowDeleteSuccess(false)}
          duration={2500}
        />
      )}
      {showDeleteModal && (
        <ConfirmModal
          title="Confirmar exclusão do projeto"
          text="Tem certeza de que deseja excluir este projeto? Essa ação é permanente e não poderá ser desfeita."
          onConfirm={handleConfirmDelete}
          onCancel={handleCancelDelete}
        />
      )}

      {showInterestModal && (
        <ConfirmModal
          title="Deseja demonstrar interesse neste projeto?"
          text="Após confirmar, sua solicitação será enviada ao professor responsável."
          onConfirm={handleConfirmInterest}
          onCancel={handleCancelInterest}
        />
      )}

      {showEditSuccess && (
        <InfoModal
          title="Dados do projeto atualizados com sucesso!"
          closeModal={() => setShowEditSuccess(false)}
          duration={2500}
        />
      )}

      {showEditProjectModal && (
        <PopUpEditProject
          closeModal={closeEditProjectModal}
          onSuccess={handleEditSuccess}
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
