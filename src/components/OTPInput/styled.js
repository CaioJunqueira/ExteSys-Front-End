import styled from "styled-components";
import { PrimaryWhite, PrimaryRed, InputBorderGray, PrimaryPurple } from "../../config/colors";

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  margin: 10px 0;
`;

export const InputWrapper = styled.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  margin: 10px 0;
`;

export const DigitInput = styled.input`
  font-family: "Manrope", sans-serif;
  border-radius: 8px;
  border: ${(props) =>
    props.error ? `2px solid ${PrimaryRed}` : `1px solid ${InputBorderGray}`};
  background: transparent;
  outline: none;
  color: ${PrimaryWhite};
  width: 38px;
  height: 48px;
  text-align: center;
  font-size: 20px;

  &:hover {
    transform: scale(1.000001);
  }

  &:focus {
    border: 3px solid ${PrimaryPurple};
  }
`;

export const Label = styled.label`
  font-family: "Manrope", sans-serif;
  margin-bottom: ${(props) => (props.align ? `0px` : `12px`)};
  font-size: 14px;
  font-weight: 600;
  color: ${PrimaryWhite};
`;
