import React from 'react';
import styled from 'styled-components';
import Text from '../../shared/ui/Text';

const Panel = styled.div`
  border-top: 1px solid rgba(255,255,255,.06);
  background: №FFF;
  ul { list-style: none; margin: 0; padding: 8px 16px 16px; }
  li + li { margin-top: 8px; }
  a { display: block; padding: 10px 8px; border-radius: 8px; text-decoration: none; }
  a:hover, a:focus-visible { background: rgba(255,255,255,.06); }
`;

export default function MobileMenu({ onNavigate }) {
  return (
    <Panel id="mobile-menu">
      <ul>
        <li><a href="#a"><Text as="span" family='rubik' size={16} weight={600} color='#515B6F'>Головна</Text></a></li>
        <li><a href="#b"><Text as="span" family='rubik' size={16} weight={600} color='#515B6F'>Перевізникам</Text></a></li>
        <li><a href="#c"><Text as="span" family='rubik' size={16} weight={600} color='#515B6F'>Про нас</Text></a></li>
        <li><a href="#c"><Text as="span" family='rubik' size={16} weight={600} color='#4640DE'>Профіль перевізника</Text></a></li>
        <li><a href="#c"><Text as="span" family='rubik' size={16} weight={600} color='#4640DE'>Створити профіль</Text></a></li>
        <li><a href="#c"><Text as="span" family='rubik' size={16} weight={600} color='#4640DE'>Увійти</Text></a></li>
      </ul>
    </Panel>
  );
}
