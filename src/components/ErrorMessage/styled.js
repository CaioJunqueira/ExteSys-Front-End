import styled from "styled-components";
import { PrimaryRed } from "../../config/colors";

export const ErrorMessageStyle = styled.div`
  font-family: "Manrope", sans-serif;
  color: ${PrimaryRed};
  font-size: 13px;
  max-width: ${(props) => props.maxWidth || "370px"};
  font-weight: 500;
  padding-left: ${(props) => props.paddingLeft ? "180px" : ""};
`;
