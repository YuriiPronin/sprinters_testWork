import React from 'react';
import styled from 'styled-components';

import { useMediaQuery } from './useMediaQuery';
import DesktopNav from './DesktopNav';
import MobileMenu from './MobileMenu';
import Button from '../../shared/ui/Button';
import BurgerButton from './BurgerButton';

import logo from '../../images/logo.svg'

const Wrap = styled.header`
  position: sticky; top: 0; z-index: 100;
  backdrop-filter: blur(6px);
  border-bottom: 1px solid rgba(255,255,255,.06);
`;

const Bar = styled.div`
  max-width: 1200px; margin: 0 auto; padding: 14px 16px;
  display: flex; justify-content: space-between; align-items: center;
`;

const LogoLink = styled.a`
  display: inline-flex; align-items: center; gap: 8px; min-height: 40px;
  text-decoration: none;
`;

const Img = styled.img`
  width: 160px;
  height: 48px;
`

const Actions = styled.div` display: flex; gap: 32px; align-items: center; `;

const SkipLink = styled.a`
  position: absolute; left: 8px; top: -40px;
  background: #fff; color: #000; padding: 8px 12px; border-radius: 8px;
  transition: top .2s;
  &:focus { top: 8px; }
`;

export default function Header() {
  const isDesktop = useMediaQuery('(min-width: 992px)');
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => (document.documentElement.style.overflow = '');
  }, [open]);

  React.useEffect(() => {
    if (isDesktop && open) setOpen(false);
  }, [isDesktop, open]);

  React.useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <Wrap>
      <SkipLink href="#main">Перейти до контенту</SkipLink>

      <Bar>
        <LogoLink href="../../images/logo.svg" aria-label="На головну">
          <Img src={logo} alt="Логотип" />
        </LogoLink>

        {isDesktop ? <DesktopNav /> : <span />}

        <Actions>
          {isDesktop && <Button bg='none' width='197px' height='50px' fontFamily='Rubik' fontSize='16px' fontWeight='700' fontColor='#4640DE'>Створити профіль</Button>}
          {isDesktop && <Button bg='#4640DE' width='fit-content' height='50px' padding='12px 24px' fontFamily='Rubik' fontSize='16px' fontWeight='700' fontColor='#FFF'>Увійти</Button>}
          {!isDesktop && <BurgerButton open={open} onClick={() => setOpen(v => !v)} />}
        </Actions>
      </Bar>

      {!isDesktop && open && <MobileMenu onNavigate={() => setOpen(false)} />}
    </Wrap>
  );
}
