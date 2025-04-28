import { useState } from "react";
import {
  ModalBackground,
  ModalWrapper,
  ModalContainer,
  Header,
  LeftContent,
  IconContainer,
  IconImage,
  Title,
  RightContent,
  CloseButton,
  MainContent,
  Footer,
  MainContentWrapper,
} from "./styled";
import BlueCloseIcon from "../../../assets/images/FlatCloseIconBlue.svg";
import BlueButton from "../../BlueButton";
import WhiteButton from "../../WhiteButton";

import PropTypes from "prop-types";

export default function FormModal({
  icon,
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
        <ModalContainer >
          <Header className="modal-header">
            <LeftContent>
              <IconContainer>{icon && <IconImage src={icon} />}</IconContainer>
              <Title>{title}</Title>
            </LeftContent>
            <RightContent>
              <CloseButton onClick={handleClose}>
                <img className="close-icon" src={BlueCloseIcon} />
              </CloseButton>
            </RightContent>
          </Header>
          <MainContentWrapper className="modal-main-content-wrapper">
            <MainContent className="modal-main-content" pannel={pannel} >{children}</MainContent>
          </MainContentWrapper>
          <Footer className="modal-footer">
            <WhiteButton
              width="189px"
              text="Cancelar"
              showText
              onClick={handleClose}
            />
            <BlueButton width="189px" onClick={onConfirm} loading={isLoading}>
              Confirmar
            </BlueButton>
          </Footer>
        </ModalContainer>
      </ModalWrapper>
    </ModalBackground>
  );
}

FormModal.propTypes = {
  icon: PropTypes.string,
  title: PropTypes.string,
  children: PropTypes.node,
  closeModal: PropTypes.func,
  onConfirm: PropTypes.func,
  isLoading: PropTypes.bool,
  pannel: PropTypes.bool,
};
