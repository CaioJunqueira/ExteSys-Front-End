import styled from "styled-components";
import {
  SidebarButtonPurple,
  PrimaryTextGray,
  SidebarButtonHoverPurple,
  GrayStroke,
  SidebarButtonStroke,
  PrimaryPurple,
} from "../../config/colors";

export const SidebarButtonContainer = styled.button`
  font-family: "Manrope", sans-serif;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: none;
  cursor: pointer;
  border-radius: 8px;
  background: ${(props) => (props.$active ? `${SidebarButtonHoverPurple}` : `${SidebarButtonPurple}`)};
  color: ${(props) => (props.$active ? `${PrimaryPurple}` : `${PrimaryTextGray}`)};
  font-size: 14px;
  font-weight: 600;
  width: 100%;
  height: 44px;
  padding: 14px 14px;
  border: ${(props) => (props.$active ? `` : `1px solid ${SidebarButtonStroke}`)};
  transition: background 0.1s;

  &:hover {
    background: ${SidebarButtonHoverPurple};
    transform: scale(1.01);
    border: 1px solid ${SidebarButtonStroke};
  }
`;

export const IconImage = styled.img`
  margin-right: 10px;
`;

export const LeftContent = styled.div`
  display: flex;
  align-items: center;
`;

export const RightContent = styled.div`
  display: flex;
  align-items: center;
  margin-left: auto;
`;
