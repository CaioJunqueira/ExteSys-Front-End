import {
  PurpleButtonContainer,
  IconImage,
  SpinnerContainer,
  Spinner,
} from "./styled";
import PropTypes from "prop-types";

export default function PurpleButton({
  children,
  margin,
  height,
  width,
  fontSize,
  type = "button",
  onClick,
  loading,
  icon,
}) {
  return (
    <PurpleButtonContainer
      margin={margin}
      width={width}
      height={height}
      fontSize={fontSize}
      type={type}
      onClick={onClick}
      $loading={loading}
    >
      {loading ? (
        <>
          {children}
          <SpinnerContainer>
            <Spinner />
          </SpinnerContainer>
        </>
      ) : (
        <>
          {icon && <IconImage src={icon} />}
          {children}
        </>
      )}
    </PurpleButtonContainer>
  );
}

PurpleButton.propTypes = {
  children: PropTypes.node.isRequired,
  margin: PropTypes.string,
  width: PropTypes.string,
  height: PropTypes.string,
  fontSize: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  onClick: PropTypes.func,
  loading: PropTypes.bool,
  icon: PropTypes.string,
};
