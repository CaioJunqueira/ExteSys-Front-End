import styled from "styled-components";
import {
  GeneralBackgroundDarkPurple,
  CardBoxShadow,
  CardStroke,
  PrimaryTextGray,
  SecondaryPurple,
} from "../../config/colors";

export const CardWrapper = styled.div`
  font-family: "Manrope", sans-serif;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 310px;
  min-height: 272px;
  height: fit-content;
  background-color: ${GeneralBackgroundDarkPurple};
  box-shadow: ${CardBoxShadow};
  border-radius: 10px;
  border: 2px solid ${CardStroke};
  padding: 20px 20px 10px 20px;
  gap: 20px;
`;

export const ProjectInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Title = styled.h2`
  font-size: 15px;
  color: ${PrimaryTextGray};
  font-weight: 500;
`;

export const InfosContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

export const Row = styled.div`
  display: flex;
  align-items: flex-start;
  font-size: 13px;
  font-weight: 500;
  color: ${SecondaryPurple};
  line-height: 1.4;
  margin-bottom: 4px;

  .infos-text {
    font-weight: 400;
    color: ${PrimaryTextGray};
    margin-left: 5px;
    word-break: break-word;
    overflow-wrap: break-word;
    white-space: normal;
    flex: 1;
  }
`;

export const ButtonFooter = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;
