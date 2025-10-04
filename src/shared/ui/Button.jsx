import React from 'react';
import styled from 'styled-components';

const BP = { md: 992, sm: 480 };

const SButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;

  background: ${({ $bg }) => $bg ?? '#5B8CFF'};
  color: ${({ $color }) => $color ?? '#0B0D12'};
  border: ${({ $border }) => $border ?? 'none'};
  border-radius: ${({ $radius }) => $radius ?? '0px'};

  padding: ${({ $padding }) => $padding ?? '12px 16px'};

  margin-top: ${({ $mt }) => $mt ?? '0'};
  margin-right: ${({ $mr }) => $mr ?? '0'};
  margin-bottom: ${({ $mb }) => $mb ?? '0'};
  margin-left: ${({ $ml }) => $ml ?? '0'};

  width: ${({ $width }) => $width ?? 'auto'};
  height: ${({ $height }) => $height ?? 'auto'};

  font-family: ${({ $fontFamily }) => $fontFamily ?? 'sans-serif'};
  font-size: ${({ $fontSize }) => $fontSize ?? '16px'};
  font-weight: ${({ $fontWeight }) => $fontWeight ?? 600};
  line-height: ${({ $lineHeight }) => $lineHeight ?? 1.2};
  letter-spacing: ${({ $letterSpacing }) => $letterSpacing ?? 'normal'};
  color: ${({ $fontColor }) => $fontColor ?? 'black'};

  cursor: pointer;
  user-select: none;
  transition: filter .15s ease, transform .15s ease;

  &:hover { filter: brightness(1.05); }
  &:active { transform: translateY(0.5px); }

  &:focus-visible {
    outline: 2px solid currentColor;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: .6;
    cursor: not-allowed;
  }

  @media (max-width: ${BP.md}px) {
    font-size: ${({ $mdFontSize, $fontSize }) => $mdFontSize ?? $fontSize ?? '16px'};
    padding: ${({ $mdPadding, $padding }) => $mdPadding ?? $padding ?? '12px 16px'};
    width: ${({ $mdWidth, $width }) => $mdWidth ?? $width ?? 'auto'};
    height: ${({ $mdHeight, $height }) => $mdHeight ?? $height ?? 'auto'};
    border-radius: ${({ $mdRadius, $radius }) => $mdRadius ?? $radius ?? '12px'};
  }

  @media (max-width: ${BP.sm}px) {
    font-size: ${({ $smFontSize, $mdFontSize, $fontSize }) =>
      $smFontSize ?? $mdFontSize ?? $fontSize ?? '16px'};
    padding: ${({ $smPadding, $mdPadding, $padding }) =>
      $smPadding ?? $mdPadding ?? $padding ?? '12px 16px'};
    width: ${({ $smWidth, $mdWidth, $width }) =>
      $smWidth ?? $mdWidth ?? $width ?? 'auto'};
    height: ${({ $smHeight, $mdHeight, $height }) =>
      $smHeight ?? $mdHeight ?? $height ?? 'auto'};
    border-radius: ${({ $smRadius, $mdRadius, $radius }) =>
      $smRadius ?? $mdRadius ?? $radius ?? '12px'};
  }
`;

export default function Button({
  children,
  bg, color, border, radius,
  padding,
  mt, mr, mb, ml,
  width, height,
  fontSize, fontWeight, lineHeight, letterSpacing, fontFamily, fontColor,
  type = 'button',
  ...rest
}) {
  return (
    <SButton
      type={type}
      $bg={bg}
      $color={color}
      $border={border}
      $radius={radius}
      $padding={padding}
      $mt={mt}
      $mr={mr}
      $mb={mb}
      $ml={ml}
      $width={width}
      $height={height}
      $fontFamily={fontFamily}
      $fontSize={fontSize}
      $fontWeight={fontWeight}
      $lineHeight={lineHeight}
      $fontColor={fontColor}
      $letterSpacing={letterSpacing}
      {...rest}
    >
      {children}
    </SButton>
  );
}
