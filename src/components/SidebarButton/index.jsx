import {
  SidebarButtonContainer,
  IconImage,
  LeftContent,
  RightContent,
} from "./styled";
import PropTypes from "prop-types";

import ArrowIconGray from "../../assets/arrow-right-icon-gray.svg";
import ArrowIconPurple from "../../assets/arrow-right-icon-purple.svg";

export default function SidebarButton({
  children,
  type = "button",
  onClick,
  icon,
  active = false,
}) {
  return (
    <SidebarButtonContainer type={type} onClick={onClick} $active={active}>
      <LeftContent>
        {icon && <IconImage src={icon} />}
        {children}
      </LeftContent>
      <RightContent>
        <img src={active ? ArrowIconPurple : ArrowIconGray} alt="arrow icon" />
      </RightContent>
    </SidebarButtonContainer>
  );
}

SidebarButton.propTypes = {
  children: PropTypes.node.isRequired,
  type: PropTypes.oneOf(["button", "submit", "reset"]),
  onClick: PropTypes.func,
  icon: PropTypes.string,
  active: PropTypes.bool,
};
