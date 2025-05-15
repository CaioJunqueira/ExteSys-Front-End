import styled, { keyframes } from "styled-components";
import {
  PrimaryWhite,
  BackgroundDarkPurple,
  CardDarkStroke,
  PrimaryTextGray,
} from "../../../config/colors";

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
  width: 450px;
  min-height: 307px;
  max-height: 466px;
  background-color: ${BackgroundDarkPurple};
  border-radius: 10px;
  border: 2px solid ${CardDarkStroke};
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
  border-bottom: 1px solid ${CardDarkStroke};
  padding: 0 30px;
  position: absolute;
  transform: translate(0%, -100%);
`;

export const Title = styled.div`
  display: flex;
  font-family: "Manrope", sans-serif;
  font-size: 16px;
  font-weight: 500;
  color: ${PrimaryWhite};
`;

export const CloseButton = styled.button`
  display: flex;
  background: none;
  border: none;
  cursor: pointer;

  &:hover {
    transform: scale(1.05);
  }
`;


export const MainContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  flex: 1;
  overflow-y: auto;
  padding: 30px;
  
  &::-webkit-scrollbar {
    width: 6px;
  }
  
  &::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }
  
  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
  `;

export const MainContent = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 370px;
  word-break: break-word;
  `;

  export const DescriptionText = styled.p`
    color: ${PrimaryTextGray};
    font-family: "Manrope", sans-serif;
    font-size: 15px;
    font-weight: 400;
  `;