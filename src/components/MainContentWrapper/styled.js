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
  justify-content: ${(props) =>
    props.role === "student" && location.pathname === "/project-submission"
      ? "center"
      : ""};
  padding: 25px;
  overflow-x: hidden;
  background-color: ${MainWrapperBackground};
  border-radius: 10px;
  border: 1px solid ${StrokeContainer};
  z-index: 1;
  margin: ${(props) =>
    props.role === "student" && location.pathname === "/project-submission"
      ? "80px 0"
      : "40px 0"};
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
  display: ${(props) => (props.column ? "flex" : "flex")};
  gap: ${(props) => (props.column ? "0.5rem" : "1rem")};
  flex-wrap: ${(props) => (props.column ? "none" : "wrap")};
  justify-content: ${(props) => (props.column ? "flex-start" : "")};
  flex-direction: ${(props) => (props.column ? "column" : "row")};
  width: 100%;
  padding: ${(props) => (props.column ? "0 7px 0 0" : "0 0 0 60px")};
  overflow-y: auto;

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
