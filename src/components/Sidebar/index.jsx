import { useState } from "react";
import {
  SidebarContainer,
  SidebarHeader,
  LogoSidebar,
  HeaderButton,
  MainContent,
  ButtonsSection,
  DividerLine,
  ProfileContainer,
  UserName,
} from "./styled";

import LogoSidebarImage from "../../assets/Logo-ExteSys-sidebar-white.svg";
import SidebarCloseIcon from "../../assets/close-sidebar-icon.svg";
import PurpleButton from "../PurpleButton";
import LogoutIcon from "../../assets/logout-icon-white.svg";
import SidebarButton from "../SidebarButton";
import UserLoggedIcon from "../../assets/user-logged-icon.svg";

// Ícones brancos
import UploadProjectIconWhite from "../../assets/upload-icon-white.svg";
import ProjectIconWhite from "../../assets/project-icon-white.svg";
import ProjectDoneIconWhite from "../../assets/project-done-icon-white.svg";
import ProjectProposalIconWhite from "../../assets/proposal-icon-white.svg";

// Ícones roxos (ativos)
import UploadProjectIconPurple from "../../assets/upload-icon-purple.svg";
import ProjectIconPurple from "../../assets/project-icon-purple.svg";
import ProjectDoneIconPurple from "../../assets/project-done-icon-purple.svg";
import ProjectProposalIconPurple from "../../assets/proposal-icon-purple.svg";

import { useLocation, useNavigate } from "react-router-dom";
import { logout } from "../../store/slices/authSlice";
import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { fetchUserData } from "../../store/slices/authSlice";

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user, isAuthenticated, role } = useSelector((state) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchUserData());
    }
  }, [isAuthenticated, dispatch]);



  const handleExit = () => {
    dispatch(logout());
    navigate("/login", { replace: true });
  };

  const handleToggle = () => {
    setIsCollapsed(!isCollapsed);
  };

  const buttonsData = [
    {
      label: "Submissão de projetos",
      path: "/project-submission",
      iconWhite: UploadProjectIconWhite,
      iconPurple: UploadProjectIconPurple,
    },
    {
      label: "Projetos disponíveis",
      path: "/available-projects",
      iconWhite: ProjectIconWhite,
      iconPurple: ProjectIconPurple,
    },
    {
      label: "Projetos finalizados",
      path: "/finished-projects",
      iconWhite: ProjectDoneIconWhite,
      iconPurple: ProjectDoneIconPurple,
    },
    {
      label: "Propostas de projetos",
      path: "/project-proposals",
      iconWhite: ProjectProposalIconWhite,
      iconPurple: ProjectProposalIconPurple,
    },
  ];

  // Aqui fazemos o filtro baseado no role
  const filteredButtons = buttonsData.filter((btn) => {
    if (role === "admin" || role === "teacher") {
      return true; // mostra todos
    }
    if (role === "student") {
      // Para estudante, só deixa "Submissão de projetos" e "Projetos disponíveis"
      return (
        btn.label === "Submissão de projetos" ||
        btn.label === "Projetos disponíveis"
      );
    }
    return false; // Se o role não for reconhecido, não mostra nenhum botão
  });

  return (
    <SidebarContainer $collapsed={isCollapsed}>
      <SidebarHeader>
        {!isCollapsed && (
          <LogoSidebar>
            <img src={LogoSidebarImage} alt="extesys logo" />
          </LogoSidebar>
        )}
        <HeaderButton onClick={handleToggle}>
          <img src={SidebarCloseIcon} alt="toggle sidebar icon" />
        </HeaderButton>
      </SidebarHeader>
      {!isCollapsed && (
        <MainContent>
          <ButtonsSection>
            {filteredButtons.map((btn) => (
              <SidebarButton
                key={btn.path}
                icon={
                  location.pathname === btn.path
                    ? btn.iconPurple
                    : btn.iconWhite
                }
                active={location.pathname === btn.path}
                onClick={() => navigate(btn.path)}
              >
                {btn.label}
              </SidebarButton>
            ))}
          </ButtonsSection>

          <DividerLine />

          <ProfileContainer>
            <img src={UserLoggedIcon} alt="user logged icon" />
            <UserName>{user ? ` ${user.name}` : ""}</UserName>
          </ProfileContainer>

          <PurpleButton icon={LogoutIcon} width="100%" onClick={handleExit}>
            Sair da conta
          </PurpleButton>
        </MainContent>
      )}
    </SidebarContainer>
  );
}
