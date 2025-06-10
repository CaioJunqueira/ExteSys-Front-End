import { useRef, useState } from "react";
import { InputContainer, InputWrapper, DigitInput, Label } from "./styled";
import PropTypes from "prop-types";

export default function OTPInput({ length = 6, onChange, error}) {
  const [otp, setOtp] = useState(Array(length).fill(""));
  const inputs = useRef([]);

  const handleChange = (e, index) => {
    const rawValue = e.target.value;
    const cleanValue = rawValue.replace(/\D/g, ""); // remove tudo que não é número

    if (cleanValue.length === 0) return;

    const newOtp = [...otp];
    cleanValue.split("").forEach((char, i) => {
      const currentIndex = index + i;
      if (currentIndex < length) {
        newOtp[currentIndex] = char;
      }
    });

    setOtp(newOtp);
    onChange(newOtp.join(""));

    // Move o foco para o próximo input disponível
    const nextIndex = index + cleanValue.length;
    if (nextIndex < length) {
      inputs.current[nextIndex]?.focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputs.current[index - 1]?.focus();
    }
  };

  return (
    <InputContainer>
      <Label>Digite o código de verificação enviado no e-mail</Label>
      <InputWrapper>
        {otp.map((digit, index) => (
          <DigitInput
            key={index}
            type="text"
            inputMode="numeric"
            maxLength="1"
            value={digit}
            error={error}
            autoFocus={index === 0}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            ref={(el) => (inputs.current[index] = el)}
          />
        ))}
      </InputWrapper>
    </InputContainer>
  );
}

OTPInput.propTypes = {
  length: PropTypes.number,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.bool,
}
