import styled from "styled-components";
import {
  InputBorderGray,
  PrimaryWhite,
  PrimaryRed,
  PrimaryPurple,
  PlaceholderGray,
} from "../../config/colors";

export const InputContainer = styled.div`
  display: flex;
  flex-direction: ${(props) => (props.align ? `row` : `column`)};
  align-items: ${(props) => (props.align ? `center` : `start`)};
  justify-content: ${(props) => (props.align ? `space-between` : `start`)};
  width: ${(props) => (props.align ? `550px` : ``)};
`;

export const InputGeneralStyle = styled.input`
  font-family: "Manrope", sans-serif;
  border-radius: 8px;
  border: ${(props) =>
    props.error ? `2px solid ${PrimaryRed}` : `1px solid ${InputBorderGray}`};
  background: transparent;
  width: ${(props) => props.width || "370px"};
  height: ${(props) => props.height || "44px"};
  outline: none;
  padding: 10px 14px;
  margin: ${(props) => props.margin || "0px"};
  color: ${PrimaryWhite};

  &:hover {
    transform: scale(1.000001);
  }

  &:focus {
    border: 3px solid ${PrimaryPurple};
  }

  &::placeholder {
    color: ${PlaceholderGray};
    font-size: 13px;
    font-weight: 500;
  }

  &[type="number"]::-webkit-inner-spin-button,
  &[type="number"]::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &[type="number"] {
    appearance: textfield;
  }
`;

export const LabelStyle = styled.label`
  font-family: "Manrope", sans-serif;
  margin-bottom: ${(props) => (props.align ? `0px` : `12px`)};
  font-size: 14px;
  font-weight: 600;
  color: ${PrimaryWhite};
`;
