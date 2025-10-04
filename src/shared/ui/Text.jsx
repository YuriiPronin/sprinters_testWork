import React from 'react';
import styled, { css } from 'styled-components';

const fontMap = {
  roboto: `'Roboto', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif`,
  rubik: `'Rubik', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif`,
  lato: `'Lato', system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif`,
  system: `system-ui, -apple-system, Segoe UI, Roboto, Arial, sans-serif`,
};

const base = css`
  margin: 0;
  color: ${({ color }) => color || 'inherit'};
  font-family: ${({ family = 'roboto' }) => fontMap[family] || fontMap.roboto};
  font-weight: ${({ weight }) => weight || 400};
  font-style: ${({ italic }) => (italic ? 'italic' : 'normal')};
  text-transform: ${({ transform }) => transform || 'none'};
  text-align: ${({ align }) => align || 'left'};
  letter-spacing: ${({ ls }) => ls || 'normal'};
  line-height: ${({ lh }) =>
    lh === undefined ? 1.5 : typeof lh === 'number' ? lh : lh};
  font-size: ${({ size }) =>
    size === undefined
      ? 'var(--fs-body, 16px)'
      : typeof size === 'number'
      ? `${size}px`
      : size};
  text-wrap: ${({ wrap }) => (wrap ? wrap : 'pretty')};
`;

const oneLineTruncate = css`
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
`;

const multiLineClamp = (lines) => css`
  display: -webkit-box;
  -webkit-line-clamp: ${lines};
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const StyledText = styled.span`
  ${base}

  ${({ truncate, clampLines }) =>
    clampLines
      ? multiLineClamp(clampLines)
      : truncate
      ? oneLineTruncate
      : null}
`;

export default function Text({ children, ...rest }) {
  return <StyledText {...rest}>{children}</StyledText>;
}
