import React from 'react';
import styled from 'styled-components';

const SAvatar = styled.img`
  width: ${({ $width }) => $width ?? '50px'};
  height: ${({ $height }) => $height ?? '50px'};

  border-radius: 50%;
`

export default function Avatar({ image, width, height}) {
 return <SAvatar src={image} $width={width} $height={height}/>
}