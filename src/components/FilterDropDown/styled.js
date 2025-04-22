import styled from "styled-components";
import { PrimaryPurple, PrimaryWhite, GeneralBackgroundDarkPurple, HoverDropdownPurple } from "../../config/colors";

export const DropdownContainer = styled.div`
  font-family: "Manrope", sans-serif;
  position: relative;
  width: fit-content;
`;

export const DropdownWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

export const Label = styled.span`
  color: white;
  font-size: 14px;
  font-weight: 500;
`;

export const DropdownHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  cursor: pointer;
  width: 210px;
  height: 38px;
  background-color: ${PrimaryPurple};
  border-radius: 8px;
  padding: 0 18px;
  font-size: 14px;
  font-weight: 500;
  color: ${PrimaryWhite};
  gap: 6px;

  span {
    flex-grow: 1;
  }
`;

export const DropdownList = styled.ul`
  position: absolute;
  top: 48px;
  left: 40px;
  width: 210px;
  background-color: ${GeneralBackgroundDarkPurple};
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  border-radius: 6px;
  margin: 0;
  list-style: none;
  z-index: 10;
  overflow: hidden;
`;

export const DropdownItem = styled.li`
  padding: 14px 18px;
  cursor: pointer;
  color: ${PrimaryWhite};
  font-size: 14px;
  opacity: 90%;

  &:hover {
    background-color: ${HoverDropdownPurple};
  }

  @media (max-width: 554px) {
    padding: 14px 23px;
  }
`;

export const Icon = styled.img`
  transition: transform 0.5s ease;
  transform: ${({ isOpen }) => (isOpen ? "rotate(180deg)" : "rotate(0deg)")};
  width: 13px;
  height: 13px;
`;
