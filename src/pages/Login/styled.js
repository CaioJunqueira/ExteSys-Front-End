import styled from "styled-components";
import {
  LinkGray,
  PlaceholderGray,
  PrimaryTextGray,
  PrimaryWhite,
} from "../../config/colors";

export const LoginForm = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 20px;
`;

export const Title = styled.h1`
  font-size: 25px;
  font-weight: 600;
  color: ${PrimaryWhite};
  font-family: "Manrope", sans-serif;
`;

export const PasswordContainer = styled.div`
  display: flex;
  width: 100%;
`;

export const ForgotPassword = styled.p`
  font-size: 13px;
  font-weight: 600;
  color: ${PrimaryTextGray};
  font-family: "Manrope", sans-serif;
  cursor: pointer;

  &:hover {
    transform: scale(1.01);
  }
`;

export const SignUpLink = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: ${PlaceholderGray};
  font-family: "Manrope", sans-serif;

  &:hover {
    transform: scale(1.01);
  }

  a {
    color: ${LinkGray};
    font-weight: 700;
    text-decoration: none;
    margin-left: 5px;
  }
`;

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`
