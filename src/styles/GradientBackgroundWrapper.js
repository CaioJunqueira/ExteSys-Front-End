import styled from "styled-components";
import { backgroundGradient } from "../config/colors";

export const GradientBackgroundWrapper = styled.div.attrs((props) => ({
    className: props.className || "gradient-background-wrapper",
  }))`
    background: ${backgroundGradient};
    width: 100vw;
    height: 100vh;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    position: relative;
`