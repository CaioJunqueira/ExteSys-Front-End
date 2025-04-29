import styled from 'styled-components';
import { PrimaryWhite } from '../../config/colors';

export const Line = styled.div`
  width: 100%;
  height: 1px;
  background-color: ${PrimaryWhite};
  opacity: 10%;
  max-width: ${(props) => props.maxWidth || '100%'};
`;