import React from 'react';
import styled from 'styled-components';

const Btn = styled.button`
  display: inline-flex; align-items: center; justify-content: center;
  width: 40px; height: 40px; border: 0; border-radius: 10px;
  background: rgba(255,255,255,.08);
`;

export default function BurgerButton({ open, ...rest }) {
  return (
    <Btn aria-label="Меню" aria-expanded={open} aria-controls="mobile-menu" {...rest}>
      {open ? '✕' : '☰'}
    </Btn>
  );
}
