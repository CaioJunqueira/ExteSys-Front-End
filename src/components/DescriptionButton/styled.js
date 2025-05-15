import styled from "styled-components";
import { SecondaryPurple, PrimaryTextGray } from "../../config/colors";

export const DescriptionButtonContainer = styled.button`
  font-family: "Manrope", sans-serif;
  display: flex;
  padding-left: 5px;
  border: ${(props) =>
    props.border ? `1px solid ${SecondaryPurple}` : "none"};
  cursor: ${({ $loading }) => ($loading ? "wait" : "pointer")};
  border-radius: 8px;
  background: transparent;
  color: ${PrimaryTextGray};
  font-size: ${(props) => props.fontSize || "14px"};
  font-weight: 600;
  width: 110px;
  height: 20px;
  transition: background 0.2s, transform 0.2s icon 0.2s;
  margin: ${(props) => props.margin || "0px"};
  gap: 4px;
  text-decoration: underline;
  text-underline-offset: 2px;

  &:hover {
    transform: scale(1.01);
  }

  .arrow-icon {
    width: 6px;
  }
`;
