import {
  DeleteButtonContainer,
  IconImage,
  SpinnerContainer,
  Spinner,
} from "./styled";
import PropTypes from "prop-types";

export default function DeleteButton({
  children,
  margin,
  height,
  width,
  fontSize,
  type = "button",
  onClick,
  loading,
  icon,
  purple = false,
  border = false,
}) {
  return (
    <DeleteButtonContainer
      margin={margin}
      width={width}
      height={height}
      fontSize={fontSize}
      type={type}
      onClick={onClick}
      $loading={loading}
      purple={purple}
      border={border}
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
    </DeleteButtonContainer>
  );
}

DeleteButton.propTypes = {
  children: PropTypes.node.isRequired,
  margin: PropTypes.string,
  width: PropTypes.string,
  height: PropTypes.string,
  fontSize: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  onClick: PropTypes.func,
  loading: PropTypes.bool,
  icon: PropTypes.string,
  purple: PropTypes.bool,
  border: PropTypes.bool,
};
