import { createGlobalStyle } from "styled-components";
import { GeneralBackgroundDarkPurple } from "../config/colors";

export default createGlobalStyle`
    *{
        margin: 0;
        padding: 0;
        outline: none;
        box-sizing: border-box;
    }

    body{
        font-family: "Manrope", 'sans-serif';
        background-color: ${GeneralBackgroundDarkPurple};
    }
`;
