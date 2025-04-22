import styled from "styled-components";
import { MainWrapperBackground, PrimaryWhite, StrokeContainer } from "../../config/colors";

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: ${(props) => props.width || "1145px"};
  min-height: 520px;
  height: fit-content;
  background-color: ${MainWrapperBackground};
  border-radius: 10px;
  border: 1px solid ${StrokeContainer};
  z-index: 1;
  margin: 40px 0;
  padding: 25px;
`;

export const WrapperHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-bottom: 26px;
  border-bottom: 1px solid ${StrokeContainer};
`

export const Title = styled.h1`
  font-size: 18px;
  font-weight: 600;
  color: ${PrimaryWhite};
`