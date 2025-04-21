import styled from 'styled-components';
import { GrayStroke, PrimaryWhite } from '../../config/colors';

export const HeaderWrapper = styled.div`
    display: flex;
    align-items: center;
    width: 100%;
    height: 80px;
    padding: 0 35px;
    border-bottom: 1px solid ${GrayStroke};
`

export const Title = styled.h1`
    font-family: 'Manrope', sans-serif;
    color: ${PrimaryWhite};
    font-size: 22px;
    font-weight: 600;
    letter-spacing: 0.5px;
`