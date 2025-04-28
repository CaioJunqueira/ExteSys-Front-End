import {
  ModalBackground,
  ModalContainer,
  IconImage,
  TextContainer,
  Title,
  Text,
  Footer,
} from "./styled";
import WarningIcon from "../../../assets/images/icon-warning-orange.svg";
import BlueButton from "../../BlueButton";
import WhiteButton from "../../WhiteButton";

import { useState } from "react";
import PropTypes from "prop-types";

export default function ConfirmModal({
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
        <Footer>
          <WhiteButton
            width="149px"
            text="Cancelar"
            showText
            onClick={handleCancel}
          />
          <BlueButton width="149px" onClick={onConfirm} loading={isLoading}>
            Confirmar
          </BlueButton>
        </Footer>
      </ModalContainer>
    </ModalBackground>
  );
}

ConfirmModal.propTypes = {
  title: PropTypes.string,
  text: PropTypes.string,
  onConfirm: PropTypes.func.isRequired,
  onCancel: PropTypes.func.isRequired,
  isLoading: PropTypes.bool,
};
