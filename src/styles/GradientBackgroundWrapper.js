import styled from "styled-components";
import { BackgroundGradient } from "../config/colors";

export const GradientBackgroundWrapper = styled.div.attrs((props) => ({
  className: props.className || "gradient-background-wrapper",
}))`
  background: ${BackgroundGradient};
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  position: relative;
`;
