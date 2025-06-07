import styled from "styled-components";
import {
  LinkGray,
  PlaceholderGray,
  PrimaryTextGray,
  PrimaryWhite,
} from "../../config/colors";

export const SignUpForm = styled.div`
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

export const StepButtonContainer = styled.div`
  display: flex;
  width: 100%;
  justify-content: flex-end;
`