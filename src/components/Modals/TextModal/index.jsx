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

import { useState } from "react";
import PropTypes from "prop-types";

export default function TextModal({
  title,
  text,
  onConfirm,
  onCancel,
  isLoading = false,
}) {
  const [closing, setClosing] = useState(false);

  const handleCancel = () => {
    setClosing(true);
    setTimeout(onCancel, 500); // Espera a animação de saída antes de chamar onCancel
  };

  return (
    <ModalBackground>
      <ModalContainer closing={closing}>
        <IconImage src={WarningIcon} />
        <TextContainer>
          <Title>{title}</Title>
          <Text>{text}</Text>
        </TextContainer>
        <InputContainer>
          <GeneralTextArea
            placeholder="Digite a descrição completa..."
            width="370px"
            height="130px"
          />
        </InputContainer>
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
          <PurpleButton width="149px" onClick={onConfirm} loading={isLoading}>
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
  isLoading: PropTypes.bool,
};
