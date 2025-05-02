import {
  ModalBackground,
  ModalContainer,
  IconImage,
  TextContainer,
  Title,
  Text,
  Footer,
  InputContainer,
} from "./styled";
import WarningIcon from "../../../assets/icon-warning-orange.svg";
import PurpleButton from "../../PurpleButton";
import DeleteButton from "../../DeleteButton";
import GeneralTextArea from "../../GeneralTextArea";
import GeneralErrorMessage from "../../GeneralErrorMessage";
import ErrorMessage from "../../ErrorMessage";

import { useState } from "react";
import PropTypes from "prop-types";
import { useSelector } from "react-redux";
import api from "../../../services/axios";

export default function TextModal({
  title,
  text,
  onConfirm,
  onCancel,
}) {
  const [closing, setClosing] = useState(false);
  const [description, setDescription] = useState("");

  const [serverError, setServerError] = useState("");
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleCancel = () => {
    setClosing(true);
    setTimeout(onCancel, 500);
  };

  const selectedProject = useSelector((state) => state.project.selectedProject);

  const validateDescription = () => {
    let formErrors = {};
    let formIsValid = true;

    // Validação da descrição
    if (!description?.trim()) {
      formErrors.description = "A descrição do motivo da reprovação não pode estar vazia.";
      formIsValid = false;
    } else if (!/^[a-zA-ZÀ-ÖØ-öø-ÿ0-9\s.,;!'"()-]+$/.test(description)) {
      formErrors.description =
        "A descrição do motivo da reprovação deve conter apenas letras, espaços e números.";
      formIsValid = false;
    } else if (description.length < 3 || description.length > 400) {
      formErrors.description =
        "A descrição do motivo da reprovação deve ter entre 15 e 400 caracteres.";
      formIsValid = false;
    }

    setErrors(formErrors);
    return formIsValid;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validateDescription()) return;
  
    setIsLoading(true);
  
    try {

      await api.patch(`/projects/${selectedProject.project_id}/reject`, {
        rejectionReason: description,
        creatorName: selectedProject.creatorName,
        creatorEmail: selectedProject.creatorEmail,
        project_theme: selectedProject.project_theme,
      });
      
      setErrors({});
      onConfirm();
    } catch (error) {
      if (error.response && error.response.status === 400) {
        setServerError("Descrição inválida ou projeto já reprovado.");
      } else {
        console.error("Erro ao reprovar projeto:", error);
        setServerError("Erro ao tentar reprovar projeto. Tente novamente.");
      }
    } finally {
      setIsLoading(false);
    }
  }
  

  const handleErrorClose = () => {
    setServerError("");
  };

  return (
    <ModalBackground>
      <ModalContainer closing={closing}>
        <IconImage src={WarningIcon} />
        <TextContainer>
          <Title>{title}</Title>
          <Text>{text}</Text>
        </TextContainer>
        <form onSubmit={handleSubmit}>
          <InputContainer>
            <GeneralTextArea
              value={description}
              placeholder="Digite a descrição completa..."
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
              <ErrorMessage maxWidth="370px">{errors.description}</ErrorMessage>
            )}
          </InputContainer>
          {serverError && (
            <GeneralErrorMessage onClose={handleErrorClose}>
              {serverError}
            </GeneralErrorMessage>
          )}
        </form>

        <Footer>
          <DeleteButton
            width="149px"
            showText
            onClick={handleCancel}
            purple
            border
          >
            Cancelar
          </DeleteButton>
          <PurpleButton width="149px" onClick={handleSubmit} loading={isLoading}>
            Confirmar
          </PurpleButton>
        </Footer>
      </ModalContainer>
    </ModalBackground>
  );
}

TextModal.propTypes = {
  title: PropTypes.string,
  text: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
};
