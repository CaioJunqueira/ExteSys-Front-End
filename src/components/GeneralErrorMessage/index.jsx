import PropTypes from "prop-types";
import { ErrorContainer, CloseButton } from "./styled";
import CloseIcon from '../../assets/red-close-icon.svg'

export default function GeneralErrorMessage({ children, onClose }) {
  return (
    <ErrorContainer>
      {children}
      {onClose && <CloseButton onClick={onClose}>{<img className="close-button" src={CloseIcon} alt="" />}</CloseButton>}
    </ErrorContainer>
  );
}

GeneralErrorMessage.propTypes = {
  children: PropTypes.node,
  onClose: PropTypes.func,
};
