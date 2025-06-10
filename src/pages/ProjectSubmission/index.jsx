import MainContentWrapper from "../../components/MainContentWrapper";
import GeneralInput from "../../components/GeneralInput";
import { SubmitContainer, DescriptionInfo } from "./styled";
import PurpleButton from "../../components/PurpleButton";
import DividerLine from "../../components/DividerLine";
import InputContainer from "../../components/InputContainer";
import ErrorMessage from "../../components/ErrorMessage";
import GeneralErrorMessage from "../../components/GeneralErrorMessage";
import InfoModal from "../../components/Modals/InfoModal";

import { useState } from "react";
import api from "../../services/axios";
import { useSelector } from "react-redux";
import GeneralTextArea from "../../components/GeneralTextArea";

export default function ProjectSubmission() {
  const [projectTheme, setProjectTheme] = useState("");
  const [projectArea, setProjectArea] = useState("");
  const [targetAudience, setTargetAudience] = useState("");
  const [responsibleTeacher, setResponsibleTeacher] = useState("");
  const [periodicity, setPeriodicity] = useState("");
  const [availableVacancies, setAvailableVacancies] = useState("");
  const [workload, setWorkload] = useState("");
  const [description, setDescription] = useState("");

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const { user, role } = useSelector((state) => state.auth);

  const handleCloseModal = () => setShowModal(false);

  const validateForm = () => {
    let formErrors = {};
    let formIsValid = true;

    if (role !== "student") {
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
    }
    // Validação da descrição
    if (!description?.trim()) {
      formErrors.description = "A descrição não pode estar vazia.";
      formIsValid = false;
    } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ0-9\s.,;!'"()-]+$/.test(description)) {
      formErrors.description =
        "A descrição deve conter apenas letras, espaços e números.";
      formIsValid = false;
    } else if (description.length < 3 || description.length > 400) {
      formErrors.description =
        "A descrição deve ter entre 15 e 400 caracteres.";
      formIsValid = false;
    }

    setErrors(formErrors);
    return formIsValid;
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    try {
      // Definindo createdBy e status com base no role
      let createdBy = role;
      let status =
        role === "teacher" || role === "admin" ? "disponível" : "proposta";

      // Função utilitária para capitalizar a primeira letra
      const capitalizeFirstLetter = (string) => {
        if (!string) return "";
        return string.charAt(0).toUpperCase() + string.slice(1);
      };

      const data =
        role === "student"
          ? {
              description,
              createdBy,
              status,
              creatorName: user.name,
              creatorEmail: user.email,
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
              createdBy,
              status,
              creatorName: user.name,
              creatorEmail: user.email,
              responsibleTeacherEmail:
                role === "student" ? undefined : user.email,
              description,
            };

      await api.post("/projects", data);

      setProjectTheme("");
      setProjectArea("");
      setTargetAudience("");
      setResponsibleTeacher("");
      setPeriodicity("");
      setAvailableVacancies("");
      setWorkload("");
      setDescription("");
      setErrors({});
      setShowModal(true);
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setServerError(
          "Um projeto com esse tema já está cadastrado. Por favor, tente novamente com outro."
        );
      } else {
        console.error("Erro ao enviar para o back-end:", error);
        setServerError(
          "Erro ao tentar cadastrar projeto. Tente novamente mais tarde."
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
      {showModal && (
        <InfoModal
          title={
            role === "student"
              ? "Proposta enviada com sucesso!"
              : "Projeto cadastrado com sucesso!"
          }
          text={
            role === "student"
              ? "Sua proposta será analisada por um professor. Você será notificado sobre a decisão."
              : "Agora você pode acessar as informações do projeto normalmente."
          }
          closeModal={handleCloseModal}
          duration={2500}
        />
      )}

      <MainContentWrapper columnContent width="720px">
        <form action="submit" onSubmit={handleSubmit}>
          <SubmitContainer>
            {(role === "admin" || role === "teacher") && (
              <>
                <InputContainer>
                  <GeneralInput
                    value={projectTheme}
                    type="text"
                    placeholder="Ex: Sustentabilidade"
                    label="Tema do projeto"
                    align
                    error={errors.projectTheme}
                    onChange={(e) => {
                      setProjectTheme(e.target.value);
                      if (errors.projectTheme)
                        setErrors((prev) => ({
                          ...prev,
                          projectTheme: null,
                        }));
                    }}
                  />
                  {errors.projectTheme && (
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.projectTheme}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
                <InputContainer>
                  <GeneralInput
                    value={projectArea}
                    type="text"
                    placeholder="Ex: Eletrônica"
                    label="Área de atuação"
                    align
                    error={errors.projectArea}
                    onChange={(e) => {
                      setProjectArea(e.target.value);
                      if (errors.projectArea)
                        setErrors((prev) => ({ ...prev, projectArea: null }));
                    }}
                  />
                  {errors.projectArea && (
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.projectArea}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
                <InputContainer>
                  <GeneralInput
                    value={targetAudience}
                    type="text"
                    placeholder="Ex: Formandos"
                    label="Público-alvo"
                    align
                    error={errors.targetAudience}
                    onChange={(e) => {
                      setTargetAudience(e.target.value);
                      if (errors.targetAudience)
                        setErrors((prev) => ({
                          ...prev,
                          targetAudience: null,
                        }));
                    }}
                  />
                  {errors.targetAudience && (
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.targetAudience}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
                <InputContainer>
                  <GeneralInput
                    value={responsibleTeacher}
                    type="text"
                    placeholder="Ex: Professor João"
                    label="Docente responsável"
                    align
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
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.responsibleTeacher}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
                <InputContainer>
                  <GeneralInput
                    value={periodicity}
                    type="text"
                    placeholder="Ex: 15h semanais"
                    label="Periodicidade"
                    align
                    error={errors.periodicity}
                    onChange={(e) => {
                      setPeriodicity(e.target.value);
                      if (errors.periodicity)
                        setErrors((prev) => ({ ...prev, periodicity: null }));
                    }}
                  />
                  {errors.periodicity && (
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.periodicity}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
                <InputContainer>
                  <GeneralInput
                    value={availableVacancies}
                    type="text"
                    placeholder="Ex: 15"
                    label="Vagas disponíveis"
                    align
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
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.availableVacancies}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
                <InputContainer>
                  <GeneralInput
                    value={workload}
                    type="number"
                    placeholder="Ex: 120"
                    label="Carga horária"
                    align
                    error={errors.workload}
                    onChange={(e) => {
                      setWorkload(e.target.value);
                      if (errors.workload)
                        setErrors((prev) => ({ ...prev, workload: null }));
                    }}
                  />
                  {errors.workload && (
                    <ErrorMessage maxWidth="550px" paddingLeft>
                      {errors.workload}
                    </ErrorMessage>
                  )}
                </InputContainer>
                <DividerLine maxWidth="550px" />
              </>
            )}
            <InputContainer>
              <GeneralTextArea
                value={description}
                placeholder="Digite a descrição completa..."
                label="Descrição do projeto"
                align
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
            {role === "student" && (
              <>
                <DescriptionInfo>
                  *Digite uma descrição completa do projeto que você gostaria de
                  propor, informando as características principais dele. Essa
                  descrição deve conter entre 15 e 400 caracteres.
                </DescriptionInfo>
              </>
            )}
            {serverError && (
              <GeneralErrorMessage onClose={handleErrorClose}>
                {serverError}
              </GeneralErrorMessage>
            )}
            <PurpleButton type="submit" loading={isLoading}>
              {role === "student" ? "Enviar proposta" : "Cadastrar projeto"}
            </PurpleButton>
          </SubmitContainer>
        </form>
      </MainContentWrapper>
    </>
  );
}
