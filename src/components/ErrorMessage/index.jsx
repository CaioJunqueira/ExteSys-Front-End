import PropTypes from "prop-types";
import { ErrorMessageStyle } from "./styled";

export default function ErrorMessage({children, maxWidth, paddingLeft}) {
  return (
    <ErrorMessageStyle maxWidth={maxWidth}  paddingLeft={paddingLeft}>
      {children}
    </ErrorMessageStyle>
  );
}

ErrorMessage.propTypes = {
  children: PropTypes.node.isRequired,
  maxWidth: PropTypes.string,
  paddingLeft: PropTypes.string,
};
