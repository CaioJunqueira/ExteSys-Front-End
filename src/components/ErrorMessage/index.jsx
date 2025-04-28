import PropTypes from "prop-types";
import { ErrorMessageStyle } from "./styled";

export default function ErrorMessage({children, maxWidth}) {
  return (
    <ErrorMessageStyle maxWidth={maxWidth} >
      {children}
    </ErrorMessageStyle>
  );
}

ErrorMessage.propTypes = {
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.string,
};
