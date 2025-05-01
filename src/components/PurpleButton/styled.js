import styled, { keyframes } from "styled-components";
import {
  PrimaryPurple,
  PrimaryWhite,
  PrimaryGray,
  HoverButtonPurple,
} from "../../config/colors";

// Animação do spinner
const spin = keyframes`
  0% {
    transform: rotate(0deg);
}
  100% {
    transform: rotate(360deg);
  }
  `;
export const PurpleButtonContainer = styled.button`
  font-family: "Manrope", sans-serif;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  cursor: ${({ $loading }) => ($loading ? "wait" : "pointer")};
  border-radius: 8px;
  background: ${({ $loading }) => ($loading ? PrimaryGray : PrimaryPurple)};
  color: ${PrimaryWhite};
  font-size: ${(props) => props.fontSize || "14px"};
  font-weight: 600;
  width: ${(props) => props.width || "370px"};
  height: ${(props) => props.height || "44px"};
  transition: background 0.2s, transform 0.2s icon 0.2s;
  margin: ${(props) => props.margin || "0px"};

  &:hover {
    background: ${({ $loading }) =>
      $loading ? PrimaryGray : HoverButtonPurple};
    transform: ${({ $loading }) => ($loading ? "none" : "scale(1.01)")};
  }
`;

export const IconImage = styled.img`
  margin-right: 10px;
`;

export const SpinnerContainer = styled.div`
  display: flex;
  position: absolute;
  width: 80%;
  transform: translate(85%, 0%);
`;

export const Spinner = styled.div`
  width: 18px;
  height: 18px;
  border: 2px solid ${PrimaryWhite};
  border-top: 2px solid transparent;
  border-radius: 50%;
  animation: ${spin} 0.8s linear infinite;
`;
