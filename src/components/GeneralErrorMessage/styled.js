import styled from 'styled-components';

export const ErrorContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
  border-radius: 10px;
  padding: 9px;
  text-align: start;
  font-family: 'Manrope', sans-serif;
  font-size: 13px;
  max-width: 261px;
  
`;

export const CloseButton = styled.button`

  align-items: center;
  background: transparent;
  border: none;
  cursor: pointer;
  margin-left: 54px;
  height: 14px;

  .close-button{
    width: 14px;
  }
`;