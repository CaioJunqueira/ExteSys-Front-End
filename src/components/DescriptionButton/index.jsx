import {
  DescriptionButtonContainer,
} from "./styled";
import ArrowIconGray from "../../assets/arrow-right-icon-gray.svg";
import PropTypes from "prop-types";

export default function DescriptionButton({
  margin,
  height,
  width,
  fontSize,
  type = "button",
  onClick,
}) {
  return (
    <DescriptionButtonContainer
      margin={margin}
      width={width}
      height={height}
      fontSize={fontSize}
      type={type}
      onClick={onClick}
    >
      <p>Ver descrição</p>
      <img src={ArrowIconGray} className="arrow-icon" />
    </DescriptionButtonContainer>
  );
}

DescriptionButton.propTypes = {
  margin: PropTypes.string,
  width: PropTypes.string,
  height: PropTypes.string,
  fontSize: PropTypes.string,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  onClick: PropTypes.func,
};
