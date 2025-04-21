import { HeaderWrapper, Title } from "./styled";
import { useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/project-submission":
        return "Submissão de Projetos";
      case "/available-projects":
        return "Projetos de Extensão Disponíveis";
      case "/finished-projects":
        return "Projetos de Extensão Finalizados";
      case "/project-proposals":
        return "Propostas de Projetos";
      default:
        return "";
    }
  };

  return (
    <HeaderWrapper>
      <Title>{getTitle()}</Title>
    </HeaderWrapper>
  );
}


