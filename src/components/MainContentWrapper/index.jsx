import FilterDropDown from "../FilterDropDown";
import {
  ContentWrapper,
  WrapperHeader,
  Title,
  ChildrenWrapper,
} from "./styled";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

export default function MainContentWrapper({
  children,
  width,
  columnContent,
  onFilterSelect,
}) {
  const location = useLocation();
  const { role } = useSelector((state) => state.auth);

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
    <ContentWrapper className="content-wrapper" width={width} role={role}>
      {showHeader && (
        <WrapperHeader className="wrapper-header">
          <Title>{getTitle()}</Title>
          <FilterDropDown onSelect={onFilterSelect} />
        </WrapperHeader>
      )}
      <ChildrenWrapper
        className="children-wrapper"
        column={columnContent}
        role={role}
      >
        {children}
      </ChildrenWrapper>
    </ContentWrapper>
  );
}

MainContentWrapper.propTypes = {
  children: PropTypes.node,
  width: PropTypes.string,
  columnContent: PropTypes.bool,
  role: PropTypes.string,
  onFilterSelect: PropTypes.func,
};
