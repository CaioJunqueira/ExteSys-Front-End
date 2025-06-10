import styled from "styled-components";
import { PrimaryWhite } from "../../config/colors"

export const ErrorContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color:rgb(125, 7, 23);
  opacity: 70%;
  color: ${PrimaryWhite};
  border: 1px solid rgb(125, 7, 23);
  border-radius: 8px;
  padding: 8px;
  text-align: start;
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 500;
  max-width: 261px;
`;

export const CloseButton = styled.button`
  align-items: center;
  background: transparent;
  border: none;
  cursor: pointer;
  margin-left: 54px;
  height: 14px;

  .close-button {
    width: 12px;
    height: 12px;;
  }
`;
