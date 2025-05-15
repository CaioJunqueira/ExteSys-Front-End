import { useState } from "react";
import {
  ModalBackground,
  ModalWrapper,
  ModalContainer,
  Header,
  Title,
  CloseButton,
  DescriptionText,
  MainContent,
  MainContentWrapper,
} from "./styled";
import CloseIcon from "../../../assets/close-icon-gray.svg";

import PropTypes from "prop-types";

export default function DescriptionModal({ children, closeModal, pannel }) {
  const [closing, setClosing] = useState(false);

  const handleClose = () => {
    setClosing(true);
    setTimeout(closeModal, 500); // Espera a animação de saída
  };

  return (
    <ModalBackground>
      <ModalWrapper closing={closing}>
        <ModalContainer>
          <Header className="modal-header">
            <Title>Descrição do projeto</Title>
            <CloseButton onClick={handleClose}>
              <img src={CloseIcon} alt="" />
            </CloseButton>
          </Header>
          <MainContentWrapper className="modal-main-content-wrapper">
            <MainContent className="modal-main-content" pannel={pannel}>
              <DescriptionText>{children}</DescriptionText>
            </MainContent>
          </MainContentWrapper>
        </ModalContainer>
      </ModalWrapper>
    </ModalBackground>
  );
}

DescriptionModal.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node,
  closeModal: PropTypes.func,
  onConfirm: PropTypes.func,
  isLoading: PropTypes.bool,
  pannel: PropTypes.bool,
};
