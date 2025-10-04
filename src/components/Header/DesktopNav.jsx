import React from 'react';
import styled from 'styled-components';
import Text from '../../shared/ui/Text';

const Nav = styled.nav`
  justify-self: center;
  ul { display: flex; gap: 24px; list-style: none; margin: 0; padding: 0; }
  a { padding: 0; border-radius: 10px; text-decoration: none; opacity: .9; }
  a:hover, a:focus-visible { opacity: 1; background: rgba(255,255,255,.06); }
`;

export default function DesktopNav() {
  return (
    <Nav aria-label="Головна навігація">
      <ul> <li><a href="#a"><Text as="span" family='rubik' size={16} weight={600} color='#515B6F'>Головна</Text></a></li>
        <li><a href="#b"><Text as="span" family='rubik' size={16} weight={600} color='#515B6F'>Перевізникам</Text></a></li>
        <li><a href="#c"><Text as="span" family='rubik' size={16} weight={600} color='#515B6F'>Про нас</Text></a></li>
        <li><a href="#c"><Text as="span" family='rubik' size={16} weight={600} color='#4640DE'>Профіль перевізника</Text></a></li>
       
      </ul>
    </Nav>
  );
}
