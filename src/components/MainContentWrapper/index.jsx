import FilterDropDown from "../FilterDropdown";
import { ContentWrapper, WrapperHeader, Title, ChildrenWrapper } from "./styled";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";

export default function MainContentWrapper({ children, width, columnContent }) {
  const location = useLocation();

  const getTitle = () => {
    switch (location.pathname) {
      case "/project-submission":
        return "";
      case "/available-projects":
        return "Todos os projetos";
      case "/finished-projects":
        return "Todos os projetos";
      case "/project-proposals":
        return "Todas as propostas";
      default:
        return "";
    }
  };

  const showHeader = location.pathname !== "/project-submission";

  return (
    <ContentWrapper width={width}>
      {showHeader && (
        <WrapperHeader>
          <Title>{getTitle()}</Title>
          <FilterDropDown />
        </WrapperHeader>
      )}
      <ChildrenWrapper column={columnContent}>
        {children}
      </ChildrenWrapper>
    </ContentWrapper>
  );
}

MainContentWrapper.propTypes = {
  children: PropTypes.node,
  width: PropTypes.string,
  columnContent: PropTypes.bool,
};
