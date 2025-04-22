import styled from "styled-components";
import {
  GeneralBackgroundDarkPurple,
  CardStroke,
  PrimaryTextGray,
  SecondaryPurple,
  BackgroundDarkPurple,
  IconContainerBoxShadow,
} from "../../config/colors";

export const CardWrapper = styled.div`
  font-family: "Manrope", sans-serif;
  display: flex;
  flex-direction: column;
  justify-content: center;
  width: 100%;
  min-height: 121px;
  height: fit-content;
  background-color: ${GeneralBackgroundDarkPurple};
  border-radius: 10px;
  border: 2px solid ${CardStroke};
  padding: 20px;
  gap: 20px;
  margin: 2px 0;
`;

export const ProjectInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const Header = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
`

export const Title = styled.h2`
  font-size: 15px;
  color: ${PrimaryTextGray};
  font-weight: 500;
`;

export const InfosContainer = styled.div`
  display: flex;
  flex-direction: row;
  gap: 100px;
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

export const Column = styled.div`
  display: flex;
  flex-direction: column;
`;

export const IconContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  background-color: ${BackgroundDarkPurple};
  border-radius: 5px;
  box-shadow: ${IconContainerBoxShadow};
  border: 1px solid ${CardStroke};
`
