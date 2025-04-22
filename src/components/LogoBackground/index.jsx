import { LogoBackgroundWrapper, LogoBackgroundImage } from "./styled";
import Logo from "../../assets/Logo-Background.svg";

export default function LogoBackground() {
  return (
    <>
      <LogoBackgroundWrapper>
        <LogoBackgroundImage src={Logo} alt="Logo" />
      </LogoBackgroundWrapper>
    </>
  );
}
