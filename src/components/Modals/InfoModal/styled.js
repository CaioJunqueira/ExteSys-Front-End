import styled, { keyframes } from "styled-components";
import { GeneralBackgroundDarkPurple, PrimaryTextGray, PrimaryWhite } from "../../../config/colors";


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
  width: fit-content;
  min-height: 168px;
  background-color: ${GeneralBackgroundDarkPurple};
  border-radius: 10px;
  border: 2px solid rgba(100, 4, 255, 0.1);
  gap: 14px;
  padding: 24px;
  animation: ${({ closing }) => (closing ? fadeOut : fadeIn)} 0.3s ease forwards;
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
  width: 212px;
  gap: 10px;
`;

export const Title = styled.h1`
  display: flex;
  font-family: "Inter", sans-serif;
  color: ${PrimaryWhite};
  font-size: 17px;
  font-weight: 500;
  text-align: center;
`;

export const Text = styled.p`
  display: flex;
  font-family: "Inter", sans-serif;
  color: ${PrimaryTextGray};
  font-size: 14px;
  font-weight: 400;
  text-align: center;
`;
