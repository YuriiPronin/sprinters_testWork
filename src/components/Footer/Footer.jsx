import React from 'react';
import styled from 'styled-components';
import Text from '../../shared/ui/Text';
import Button from '../../shared/ui/Button';

import logo from '../../images/sprinters_logo.svg'
import phone from '../../images/footer_phone.svg'
import mail from '../../images/mail.svg'
import facebook from '../../images/footer_socials/facebook.svg'
import instagram from '../../images/footer_socials/instagram.svg'
import dribble from '../../images/footer_socials/dribble.svg'
import linkedin from '../../images/footer_socials/linkedin.svg'
import twitter from '../../images/footer_socials/twitter.svg'

const BP = { md: 992, sm: 480 };

const Wrap = styled.footer`
  background: #1f2430;
  color: #cfd6e3;
  padding: 40px 0 24px;

  @media (max-width: ${BP.md}px) { padding: 32px 0 20px; }
  @media (max-width: ${BP.sm}px) { padding: 24px 0 16px; }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`;

const TopRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 24px 32px;
  align-items: flex-start;
`;

const Brand = styled.div`
  flex: 1 1 260px;
  min-width: 240px;
`;

const Col = styled.nav`
  flex: 0 1 220px;
  min-width: 200px;
`;

const Feedback = styled.div`
  flex: 0 1 360px;
  min-width: 280px;

  @media (max-width: ${BP.md}px) {
    flex: 1 1 100%;
    min-width: 0;
  }
`;

const Logo = styled.img`
  height: 28px;
  width: auto;
  display: block;
  margin-bottom: 16px;
`;

const List = styled.ul`
  margin: 12px 0 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Link = styled.a`
  color: #cfd6e3;
  text-decoration: none;
  opacity: 0.9;
  &:hover,
  &:focus-visible {
    opacity: 1;
    text-decoration: underline;
  }
`;

const FormRow = styled.form`
  margin-top: 12px;
  display: flex;
  gap: 12px;

  @media (max-width: ${BP.sm}px) {
    flex-direction: column;
  }
`;

const Input = styled.input`
  flex: 1 1 auto;
  min-width: 0;
  height: 44px;
  padding: 0 12px;
  border-radius: 10px;
  border: 1px solid #e7ebf6;
  background: #ffffff;
  color: #25324b;

  &::placeholder { color: #7c8493; }
`;

const ContactList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
`;

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: #cfd6e3;

  img { width: 18px; height: 18px; display: block; }
`;

const Divider = styled.hr`
  margin: 28px 0 16px;
  border: 0;
  border-top: 1px solid rgba(255,255,255,0.08);
`;

const BottomRow = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const Socials = styled.div`
  display: flex;
  gap: 12px;

  @media (max-width: ${BP.sm}px) {
    width: 100%;
    justify-content: center;
    order: -1;
    margin-bottom: 8px;
  }
`;

const SocialBtn = styled.a`
  width: 36px;
  height: 36px;
  border-radius: 999px;
  border: 1px solid rgba(255,255,255,0.12);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #cfd6e3;
  text-decoration: none;
  transition: background .15s ease, border-color .15s ease, color .15s ease;

  &:hover,
  &:focus-visible {
    background: rgba(255,255,255,0.08);
    border-color: rgba(255,255,255,0.24);
    color: #ffffff;
  }

  img { width: 16px; height: 16px; display: block; }
`;

export default function Footer() {
  const onSubmit = (e) => e.preventDefault();

  return (
    <Wrap>
      <Container>
        <TopRow>
          <Brand>
            <Logo src={logo} alt="Sprinters" />
            <Text as="p" family="roboto" size={16} lh={1.6} color="#cfd6e3">
              Платформа пошуку перевізників та бронювання поїздок
            </Text>
          </Brand>

          <Col aria-label="Клієнтам">
            <Text as="h4" family="rubik" size={18} weight={700} color="#e6e8ec">
              Клієнтам
            </Text>
            <List>
              <li><Link href="#">Головна</Link></li>
              <li><Link href="#">Про нас</Link></li>
              <li><Link href="#">Ціни</Link></li>
              <li><Link href="#">Маршрути</Link></li>
              <li><Link href="#">Політика приватності</Link></li>
            </List>
          </Col>

          <Col aria-label="Перевізникам">
            <Text as="h4" family="rubik" size={18} weight={700} color="#e6e8ec">
              Перевізникам
            </Text>
            <List>
              <li><Link href="#">Help Docs</Link></li>
              <li><Link href="#">Особистий кабінет</Link></li>
              <li><Link href="#">Оновлення</Link></li>
              <li><Link href="#">Контакти</Link></li>
            </List>
          </Col>

          <Feedback>
            <Text as="h4" family="rubik" size={18} weight={700} color="#e6e8ec">
              Зворотний зв’язок
            </Text>
            <Text as="p" family="roboto" size={16} lh={1.6} color="#cfd6e3" style={{ marginTop: 6 }}>
              Маєш пропозиції щодо покращення сервісу — пиши нам!
            </Text>

            <FormRow onSubmit={onSubmit}>
              <Input type="email" placeholder="Email Address" />
              <Button
                bg="linear-gradient(90deg, #5B8CFF 0%, #4640DE 100%)"
                color="#fff"
                radius="10px"
                padding="12px 16px"
                fontSize="14px"
                fontWeight="700"
              >
                Надіслати
              </Button>
            </FormRow>

            <ContactList>
              <ContactItem>
                <img src={phone} alt="" aria-hidden="true" />
                <Link href="tel:+380735555555">+38 (073) 555 55 55</Link>
              </ContactItem>
              <ContactItem>
                <img src={mail} alt="" aria-hidden="true" />
                <Link href="mailto:gmail@gmail.com">gmail@gmail.com</Link>
              </ContactItem>
            </ContactList>
          </Feedback>
        </TopRow>

        <Divider />

        <BottomRow>
          <Text as="span" family="roboto" size={14} color="#cfd6e3">
            2024 © Sprinters. All rights reserved.
          </Text>

          <Socials>
            <SocialBtn href="#" aria-label="Facebook">
              <img src={facebook} alt="" aria-hidden="true" />
            </SocialBtn>
            <SocialBtn href="#" aria-label="Instagram">
              <img src={instagram} alt="" aria-hidden="true" />
            </SocialBtn>
            <SocialBtn href="#" aria-label="Telegram">
              <img src={dribble} alt="" aria-hidden="true" />
            </SocialBtn>
            <SocialBtn href="#" aria-label="LinkedIn">
              <img src={linkedin} alt="" aria-hidden="true" />
            </SocialBtn>
            <SocialBtn href="#" aria-label="Twitter">
              <img src={twitter} alt="" aria-hidden="true" />
            </SocialBtn>
          </Socials>
        </BottomRow>
      </Container>
    </Wrap>
  );
}
