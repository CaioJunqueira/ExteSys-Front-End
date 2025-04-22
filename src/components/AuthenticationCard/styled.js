import styled from "styled-components";
import {
  GeneralBackgroundDarkPurple,
  LoginCardBoxShadow,
} from "../../config/colors";

export const CardWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 490px;
  min-height: 460px;
  height: fit-content;
  background-color: ${GeneralBackgroundDarkPurple};
  box-shadow: ${LoginCardBoxShadow};
  border-radius: 20px;
  border: 2px solid rgba(100, 4, 255, 0.1);
  padding: 30px;
`;

