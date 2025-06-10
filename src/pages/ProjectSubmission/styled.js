import styled from "styled-components";
import { PrimaryTextGray, PrimaryWhite } from "../../config/colors";

export const SubmitContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  height: fit-content;
  margin: 25px 0;
  gap: 40px;
`;

export const DescriptionInfo = styled.p`
  display: flex;
  width: 550px;
  color: ${PrimaryTextGray};
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  font-weight: 500;
  text-align: justify;
`;
