import { LogoContainerWrapper, LogoContainerImage } from "./styled";
import MainLogoExteSys from "../../assets/Logo-ExteSys-home-white.svg";

export default function LogoContainer() {
  return (
    <>
      <LogoContainerWrapper>
        <LogoContainerImage src={MainLogoExteSys} alt="Logo" />
      </LogoContainerWrapper>
    </>
  );
}
