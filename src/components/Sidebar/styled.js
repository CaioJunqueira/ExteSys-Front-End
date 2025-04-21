import styled from "styled-components";
import {
  BackgroundDarkPurple,
  InputPrimaryDarkBlue,
  PrimaryWhite,
  SideBarBoxShadow,
} from "../../config/colors";

export const SidebarContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: ${({ $collapsed }) => ($collapsed ? "center" : "")};;
  width: ${({ $collapsed }) => ($collapsed ? "50px" : "300px")};
  transition: width 0.3s ease-in-out;
  height: 100vh;
  background-color: ${BackgroundDarkPurple};
  box-shadow: ${SideBarBoxShadow};
  border-right: 0.6px solid ${InputPrimaryDarkBlue};
  padding: 28px;
  gap: 25px;
  overflow: hidden;
`;


export const SidebarHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const LogoSidebar = styled.div``;

export const HeaderButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  margin: 0;
`;

export const MainContent = styled.div`
    display: flex;
    flex-direction: column;
    gap: 25px;
`

export const ButtonsSection = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

export const DividerLine = styled.div`
  width: 100%;
  height: 1px;
  background-color: ${PrimaryWhite};
  opacity: 10%;
`;

export const ProfileContainer = styled.div`
  display: flex;
  justify-content: start;
  align-items: center;
`;

export const UserName = styled.p`
  font-family: "Manrope", sans-serif;
  font-size: 14px;
  font-weight: 500;
  color: ${PrimaryWhite};
  margin-left: 10px;
`;
