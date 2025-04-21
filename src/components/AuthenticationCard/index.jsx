import { CardWrapper } from "./styled";
import PropTypes from "prop-types";

export default function AuthenticationCard({ children }) {
  return (
    <>
      <CardWrapper>{children}</CardWrapper>
    </>
  );
}

AuthenticationCard.propTypes = {
  children: PropTypes.node,
};
