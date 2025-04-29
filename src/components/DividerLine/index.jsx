import { Line } from "./styled";
import PropTypes from "prop-types";

export default function DividerLine({maxWidth}) {
  return <Line maxWidth={maxWidth} />;
}

DividerLine.propTypes = {
  maxWidth: PropTypes.string,
};
