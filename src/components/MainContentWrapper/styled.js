import styled from "styled-components";
import {
  MainWrapperBackground,
  PrimaryWhite,
  StrokeContainer,
} from "../../config/colors";

export const ContentWrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: ${(props) => props.width || "1145px"};
  min-height: 570px;
  overflow-x: hidden;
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
  margin-bottom: 20px;
`;

export const Title = styled.h1`
  font-size: 18px;
  font-weight: 600;
  color: ${PrimaryWhite};
`;

export const ChildrenWrapper = styled.div`
  display: ${(props) => (props.column ? "flex" : "grid")};
  gap: ${(props) => (props.column ? "0.5rem" : "1rem")};
  grid-template-columns: repeat(auto-fit, minmax(310px, 1fr));
  grid-auto-rows: ${(props) =>
    props.role === "student" ? "minmax(290px, auto)" : "minmax(333px, auto)"};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  padding-right: ${(props) => (props.column ? "7px" : "")};
  align-items: center;
  place-items: center;
  width: 100%;
  overflow-y: auto;
  flex: 1 1 auto;
  min-height: 0;

  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: rgba(255, 255, 255, 0.2);
    border-radius: 3px;
  }

  &::-webkit-scrollbar-track {
    background-color: transparent;
  }
`;
