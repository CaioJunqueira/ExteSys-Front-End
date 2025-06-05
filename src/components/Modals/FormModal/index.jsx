import { useState } from "react";
import {
  ModalBackground,
  ModalWrapper,
  ModalContainer,
  Header,
  Title,
  MainContent,
  Footer,
  MainContentWrapper,
} from "./styled";

import PurpleButton from "../../PurpleButton";
import DeleteButton from "../../DeleteButton";

import PropTypes from "prop-types";

export default function FormModal({
  title,
  children,
  closeModal,
  onConfirm,
  isLoading = false,
  pannel,
}) {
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
            <Title>{title}</Title>
          </Header>
          <MainContentWrapper className="modal-main-content-wrapper">
            <MainContent className="modal-main-content" pannel={pannel}>
              {children}
            </MainContent>
          </MainContentWrapper>
          <Footer className="modal-footer">
            <DeleteButton
              width="189px"
              text="Cancelar"
              showText
              onClick={handleClose}
              purple
              border
            >
              Cancelar
            </DeleteButton>
            <PurpleButton width="189px" onClick={onConfirm} loading={isLoading}>
              {location.pathname === "available-projects" ? "Confirmar" : "Aprovar proposta"}
            </PurpleButton>
          </Footer>
        </ModalContainer>
      </ModalWrapper>
    </ModalBackground>
  );
}

FormModal.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node,
  closeModal: PropTypes.func,
  onConfirm: PropTypes.func,
  isLoading: PropTypes.bool,
  pannel: PropTypes.bool,
};
