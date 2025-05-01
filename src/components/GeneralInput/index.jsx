import PropTypes from "prop-types";
import { InputGeneralStyle, InputContainer, LabelStyle } from "./styled";

export default function GeneralInput({
  type = "text",
  placeholder,
  label,
  margin,
  width,
  value,
  onChange,
  error,
  align,
  height,
}) {
  return (
    <InputContainer align={align}>
      <LabelStyle align={align}>{label}</LabelStyle>
      <InputGeneralStyle
        type={type}
        placeholder={placeholder}
        margin={margin}
        width={width}
        value={value}
        onChange={onChange}
        error={error}
        height={height}
      />
    </InputContainer>
  );
}

GeneralInput.propTypes = {
  type: PropTypes.string,
  placeholder: PropTypes.string,
  label: PropTypes.string,
  margin: PropTypes.string,
  width: PropTypes.string,
  value: PropTypes.string,
  onChange: PropTypes.func,
  error: PropTypes.string,
  align: PropTypes.bool,
  height: PropTypes.string,
};
