import {
  ModalBackground,
  ModalContainer,
  IconImage,
  TextContainer,
  Title,
  Text,
} from "./styled";
import SuccessIcon from "../../../assets/icon-success-blue.svg";
import ErrorIcon from "../../../assets/icon-error-red.svg";

import { useEffect, useState } from "react";
import PropTypes from "prop-types";

export default function InfoModal({
  title,
  text,
  error,
  closeModal,
  duration = 3000,
}) {
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setClosing(true);
      setTimeout(closeModal, 500); // Espera a animação de saída
    }, duration);

    return () => clearTimeout(timer);
  }, [closeModal, duration]);

  return (
    <ModalBackground>
      <ModalContainer closing={closing}>
        <IconImage src={error ? ErrorIcon : SuccessIcon} />
        <TextContainer>
          <Title>{title}</Title>
          <Text>{text}</Text>
        </TextContainer>
      </ModalContainer>
    </ModalBackground>
  );
}

InfoModal.propTypes = {
  closeModal: PropTypes.func,
  error: PropTypes.bool,
  title: PropTypes.string,
  text: PropTypes.string,
  duration: PropTypes.number,
};
