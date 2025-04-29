import PropTypes from "prop-types";
import { MainContainer } from "./styled";

export default function InputContainer({ children }) {
  return <MainContainer>{children}</MainContainer>;
}

InputContainer.PropTypes = {
  children: PropTypes.node,
};
