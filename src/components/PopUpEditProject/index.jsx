import { MainContent, FormContainer } from "./styled";
import GeneralInput from "../GeneralInput";
import GeneralErrorMessage from "../GeneralErrorMessage";
import ErrorMessage from "../ErrorMessage";
import InputContainer from "../InputContainer";
import GeneralTextArea from "../GeneralTextArea";

import FormModal from "../Modals/FormModal";
import PropTypes from "prop-types";
import { useState, useEffect } from "react";
import api from "../../services/axios";
import { useSelector, useDispatch } from "react-redux";
import { fetchUserData } from "../../store/slices/authSlice";
import { useLocation } from "react-router-dom";

export default function PopUpEditProject({
  closeModal,
  onSuccess,
  onApprove,
  isApproval,
}) {
  const [projectTheme, setProjectTheme] = useState("");
  const [projectArea, setProjectArea] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [responsibleTeacher, setResponsibleTeacher] = useState("");
  const [periodicity, setPeriodicity] = useState("");
  const [availableVacancies, setAvailableVacancies] = useState("");
  const [workload, setWorkload] = useState("");
  const [description, setDescription] = useState("");

  const location = useLocation();

  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const selectedProject = useSelector((state) => state.project.selectedProject);

  const dispatch = useDispatch();
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchUserData());
    }
  }, [isAuthenticated, dispatch]);

  const validateForm = () => {
    let formErrors = {};
    let formIsValid = true;

    // Validação do Tema do Projeto
    if (!projectTheme?.trim()) {
      formErrors.projectTheme = "Tema do projeto não pode estar vazio.";
      formIsValid = false;
    } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ0-9\s.,;!'"()-]+$/.test(projectTheme)) {
      formErrors.projectTheme =
        "Tema do projeto deve conter apenas letras, espaços e números.";
      formIsValid = false;
    } else if (projectTheme.length < 3 || projectTheme.length > 100) {
      formErrors.projectTheme =
        "Tema do projeto deve ter entre 3 e 100 caracteres.";
      formIsValid = false;
    }

    // Validação da Área de Atuação
    if (!projectArea?.trim()) {
      formErrors.projectArea = "Área de atuação não pode estar vazia.";
      formIsValid = false;
    } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ\s]+$/.test(projectArea)) {
      formErrors.projectArea =
        "Área de atuação deve conter apenas letras e espaços.";
      formIsValid = false;
    }

    // Validação do Público-Alvo
    if (!targetAudience?.trim()) {
      formErrors.targetAudience = "Público-alvo não pode estar vazio.";
      formIsValid = false;
    } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ\s]+$/.test(targetAudience)) {
      formErrors.targetAudience =
        "Público-alvo deve conter apenas letras e espaços.";
      formIsValid = false;
    }

    if (location.pathname === "/available-projects") {
      // Validação do Docente Responsável
      if (!responsibleTeacher?.trim()) {
        formErrors.responsibleTeacher =
          "Docente responsável não pode estar vazio.";
        formIsValid = false;
      } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ\s.]+$/.test(responsibleTeacher)) {
        formErrors.responsibleTeacher =
          "Docente responsável deve conter apenas letras, espaços e pontos.";
        formIsValid = false;
      }
    }

    // Validação da Periodicidade
    if (!periodicity?.trim()) {
      formErrors.periodicity = "Periodicidade não pode estar vazia.";
      formIsValid = false;
    } else if (periodicity.length < 2 || periodicity.length > 50) {
      formErrors.periodicity =
        "Periodicidade deve ter entre 2 e 50 caracteres.";
      formIsValid = false;
    }

    // Validação das Vagas Disponíveis
    if (!String(availableVacancies).trim()) {
      formErrors.availableVacancies = "Número de vagas não pode estar vazio.";
      formIsValid = false;
    } else if (!/^\d+$/.test(String(availableVacancies))) {
      formErrors.availableVacancies =
        "Número de vagas deve conter apenas números.";
      formIsValid = false;
    }

    // Validação da Carga Horária
    if (!String(workload).trim()) {
      formErrors.workload = "Carga horária não pode estar vazia.";
      formIsValid = false;
    } else if (!/^\d+$/.test(String(workload))) {
      formErrors.workload = "Carga horária deve conter apenas números.";
      formIsValid = false;
    }

    // Validação da descrição
    if (!description?.trim()) {
      formErrors.description = "A descrição não pode estar vazia.";
      formIsValid = false;
    } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ0-9\s.,;!'"()-]+$/.test(description)) {
      formErrors.description =
        "A descrição deve conter apenas letras, espaços e números.";
      formIsValid = false;
    } else if (description.length < 15 || description.length > 400) {
      formErrors.description =
        "A descrição deve ter entre 15 e 400 caracteres.";
      formIsValid = false;
    }

    setErrors(formErrors);
    return formIsValid;
  };

  useEffect(() => {
    if (selectedProject) {
      setProjectTheme(selectedProject.project_theme);
      setProjectArea(selectedProject.project_area);
      setTargetAudience(selectedProject.target_audience);
      setResponsibleTeacher(selectedProject.responsible_teacher);
      setPeriodicity(selectedProject.periodicity);
      setAvailableVacancies(selectedProject.available_vacancies);
      setWorkload(selectedProject.workload);
      setDescription(selectedProject.description);
    }
  }, [selectedProject]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      // Função utilitária para capitalizar a primeira letra
      const capitalizeFirstLetter = (string) => {
        if (!string) return "";
        return string.charAt(0).toUpperCase() + string.slice(1);
      };

      const data =
        location.pathname === "/project-proposals"
          ? {
              project_theme: capitalizeFirstLetter(projectTheme.trim()),
              project_area: capitalizeFirstLetter(projectArea.trim()),
              target_audience: capitalizeFirstLetter(targetAudience.trim()),
              responsible_teacher: user.name,
              periodicity: capitalizeFirstLetter(periodicity.trim()),
              available_vacancies: availableVacancies,
              workload,
              description,
              responsibleTeacherEmail: user.email,
              status: "disponível",
            }
          : {
              project_theme: capitalizeFirstLetter(projectTheme.trim()),
              project_area: capitalizeFirstLetter(projectArea.trim()),
              target_audience: capitalizeFirstLetter(targetAudience.trim()),
              responsible_teacher: capitalizeFirstLetter(
                responsibleTeacher.trim()
              ),
              periodicity: capitalizeFirstLetter(periodicity.trim()),
              available_vacancies: availableVacancies,
              workload,
              description,
            };

      if (location.pathname === "/available-projects") {
        await api.patch(`/projects/${selectedProject.project_id}`, data);
      } else {
        await api.put(
          `/projects/${selectedProject.project_id}/approve`,
          data
        );
      }

      setErrors({});

      if (isApproval && typeof onApprove === "function") {
        await onApprove();
      }

      onSuccess();
      closeModal();
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setServerError(
          "Um projeto com esse tema já está cadastrado. Por favor, tente novamente com outro."
        );
      } else {
        console.error("Erro ao enviar para o back-end:", error);
        setServerError(
          "Erro ao tentar atualizar dados do projeto. Tente novamente mais tarde."
        );
      }
    } finally {
      setIsLoading(false);
    }
  }

  const handleErrorClose = () => {
    setServerError("");
  };

  return (
    <>
      <FormModal
        title={
          location.pathname === "/available-projects"
            ? "Editar Informações do Projeto"
            : "Adicione informações e aprove a proposta de projeto"
        }
        closeModal={closeModal}
        onConfirm={handleSubmit}
        isLoading={isLoading}
      >
        <MainContent>
          <form onSubmit={handleSubmit} className="form-project-popup">
            <FormContainer>
              <InputContainer>
                <GeneralInput
                  value={projectTheme}
                  type="text"
                  placeholder="Ex: Sustentabilidade"
                  label="Tema do projeto"
                  error={errors.projectTheme}
                  onChange={(e) => {
                    setProjectTheme(e.target.value);
                    if (errors.projectTheme)
                      setErrors((prev) => ({ ...prev, projectTheme: null }));
                  }}
                />
                {errors.projectTheme && (
                  <ErrorMessage maxWidth="370px">
                    {errors.projectTheme}
                  </ErrorMessage>
                )}
              </InputContainer>
              <InputContainer>
                <GeneralInput
                  value={projectArea}
                  type="text"
                  placeholder="Ex: Eletrônica"
                  label="Área de atuação"
                  error={errors.projectArea}
                  onChange={(e) => {
                    setProjectArea(e.target.value);
                    if (errors.projectArea)
                      setErrors((prev) => ({ ...prev, projectArea: null }));
                  }}
                />
                {errors.projectArea && (
                  <ErrorMessage maxWidth="370px">
                    {errors.projectArea}
                  </ErrorMessage>
                )}
              </InputContainer>
              <InputContainer>
                <GeneralInput
                  value={targetAudience}
                  type="text"
                  placeholder="Ex: Formandos"
                  label="Público-alvo"
                  error={errors.targetAudience}
                  onChange={(e) => {
                    setTargetAudience(e.target.value);
                    if (errors.targetAudience)
                      setErrors((prev) => ({ ...prev, targetAudience: null }));
                  }}
                />
                {errors.targetAudience && (
                  <ErrorMessage maxWidth="370px">
                    {errors.targetAudience}
                  </ErrorMessage>
                )}
              </InputContainer>
              {location.pathname === "/available-projects" && (
                <InputContainer>
                  <GeneralInput
                    value={responsibleTeacher}
                    type="text"
                    placeholder="Ex: Professor João"
                    label="Docente responsável"
                    error={errors.responsibleTeacher}
                    onChange={(e) => {
                      setResponsibleTeacher(e.target.value);
                      if (errors.responsibleTeacher)
                        setErrors((prev) => ({
                          ...prev,
                          responsibleTeacher: null,
                        }));
                    }}
                  />
                  {errors.responsibleTeacher && (
                    <ErrorMessage maxWidth="370px">
                      {errors.responsibleTeacher}
                    </ErrorMessage>
                  )}
                </InputContainer>
              )}
              <InputContainer>
                <GeneralInput
                  value={periodicity}
                  type="text"
                  placeholder="Ex: 15h semanais"
                  label="Periodicidade"
                  error={errors.periodicity}
                  onChange={(e) => {
                    setPeriodicity(e.target.value);
                    if (errors.periodicity)
                      setErrors((prev) => ({ ...prev, periodicity: null }));
                  }}
                />
                {errors.periodicity && (
                  <ErrorMessage maxWidth="370px">
                    {errors.periodicity}
                  </ErrorMessage>
                )}
              </InputContainer>
              <InputContainer>
                <GeneralInput
                  value={availableVacancies}
                  type="text"
                  placeholder="Ex: 15"
                  label="Vagas disponíveis"
                  error={errors.availableVacancies}
                  onChange={(e) => {
                    setAvailableVacancies(e.target.value);
                    if (errors.availableVacancies)
                      setErrors((prev) => ({
                        ...prev,
                        availableVacancies: null,
                      }));
                  }}
                />
                {errors.availableVacancies && (
                  <ErrorMessage maxWidth="370px">
                    {errors.availableVacancies}
                  </ErrorMessage>
                )}
              </InputContainer>
              <InputContainer>
                <GeneralInput
                  value={workload}
                  type="text"
                  placeholder="Ex: 120"
                  label="Carga horária"
                  error={errors.workload}
                  onChange={(e) => {
                    setWorkload(e.target.value);
                    if (errors.workload)
                      setErrors((prev) => ({ ...prev, workload: null }));
                  }}
                />
                {errors.workload && (
                  <ErrorMessage maxWidth="370px">
                    {errors.workload}
                  </ErrorMessage>
                )}
              </InputContainer>
              <InputContainer>
                <GeneralTextArea
                  value={description}
                  placeholder="Digite a descrição completa..."
                  label="Descrição do projeto"
                  width="370px"
                  height="130px"
                  error={errors.description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description)
                      setErrors((prev) => ({ ...prev, description: null }));
                  }}
                />
                {errors.description && (
                  <ErrorMessage maxWidth="550px">
                    {errors.description}
                  </ErrorMessage>
                )}
              </InputContainer>
              {serverError && (
                <GeneralErrorMessage onClose={handleErrorClose}>
                  {serverError}
                </GeneralErrorMessage>
              )}
            </FormContainer>
          </form>
        </MainContent>
      </FormModal>
    </>
  );
}

PopUpEditProject.propTypes = {
  closeModal: PropTypes.func,
  onSuccess: PropTypes.func,
  onApprove: PropTypes.func,
  isApproval: PropTypes.bool,
};
