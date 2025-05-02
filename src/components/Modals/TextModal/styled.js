import styled, { keyframes } from "styled-components";
import {
  PrimaryWhite,
  PrimaryTextGray,
  CardDarkStroke,
  BackgroundDarkPurple,
} from "../../../config/colors";

// Animações para entrada e saída do modal
const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translate(50%, -60%);
  }
  to {
    opacity: 1;
    transform: translate(50%, -50%);
  }
`;

const fadeOut = keyframes`
  from {
    opacity: 1;
    transform: translate(50%, -50%);
  }
  to {
    opacity: 0;
    transform: translate(50%, -60%);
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

export const ModalContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 50%;
  right: 50%;
  transform: translate(50%, -50%);
  z-index: 11000;
  width: 446px;
  min-height: 168px;
  background-color: ${BackgroundDarkPurple};
  border-radius: 10px;
  gap: 14px;
  padding-top: 24px;
  animation: ${({ closing }) => (closing ? fadeOut : fadeIn)} 0.3s ease forwards;
  font-family: "Manrope", sans-serif;
  border: 2px solid ${CardDarkStroke};
`;

export const IconImage = styled.img`
  width: 48px;
  height: 48px;
`;

export const TextContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 370px;
  gap: 10px;
`;

export const Title = styled.h1`
  display: flex;
  color: ${PrimaryWhite};
  font-size: 17px;
  font-weight: 500;
  text-align: center;
`;

export const Text = styled.p`
  display: flex;
  color: ${PrimaryTextGray};
  font-size: 14px;
  font-weight: 400;
  text-align: center;
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`

export const Footer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: fit-content;
  border-top: 1px solid ${CardDarkStroke};
  padding: 17px 14px;
  gap: 16px;
`
