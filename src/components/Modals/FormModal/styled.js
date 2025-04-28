import styled, { keyframes } from "styled-components";
import { primaryDarkBlue, primaryWhite } from "../../../config/colors";

// Animações para entrada e saída do modal
const fadeIn = keyframes`
from {
  opacity: 0;
  top: -5%;
}
  to {
    opacity: 1;
    top: 0%;
  }
  `;
const fadeOut = keyframes`
from {
  opacity: 1;
  top: 0%;
}
  to {
    opacity: 0;
    top: -5%;
  }
  `;
export const ModalBackground = styled.div`
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  position: fixed;
  z-index: 10000;
  background-color: rgba(0, 0, 0, 0.5);
`;

export const ModalWrapper = styled.div`
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 10000;
  animation: ${({ closing }) => (closing ? fadeOut : fadeIn)} 0.5s ease forwards;
`;

export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 449px;
  min-height: 407px;
  max-height: 566px;
  background-color: ${primaryWhite};
  border-radius: 10px;
  overflow: hidden;
  padding-top: 74px;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  @media (max-width: 475px) {
    width: 95%;
  }
`;

export const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 74px;
  height: fit-content;
  border-bottom: 1px solid #dadada;
  padding: 0 30px;
  position: absolute;
  transform: translate(0%, -100%);
`;

export const LeftContent = styled.div`
  display: flex;
  align-items: center;
  gap: 11px;
  width: 315px;
`;

export const IconContainer = styled.div`
  display: flex;
  width: 31px;
  height: 31px;
  background-color: ${primaryWhite};
  border-radius: 5px;
  border: 2px solid ${primaryDarkBlue};
  justify-content: center;
  align-items: center;
`;

export const IconImage = styled.img``;

export const Title = styled.div`
  display: flex;
  font-family: "Inter", sans-serif;
  font-size: 14px;
  font-weight: 500;
  margin-right: 10px;
`;

export const RightContent = styled.div`
  display: flex;
  align-items: center;
`;

export const CloseButton = styled.div`
  display: flex;
  width: 16px;
  height: 16px;
  cursor: pointer;

  &:hover {
    transform: scale(1.04);
  }
`;

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 74px;
  height: fit-content;
  border-top: 1px solid #dadada;
  padding: 0 27px;
  gap: 18px;
`;

export const MainContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  flex: 1;
  overflow-y: auto;
  padding: 30px;
`;

export const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: ${(props) => (props.pannel ? "330px" : "261px")};
  word-break: break-word;
`;
