import React from 'react';
import styled from 'styled-components';
import leftPattern from '../../images/left_pattern.svg';
import rightPattern from '../../images/right_pattern.svg';
import stripe_logo from '../../images/stripe_logo.svg'
import planet from '../../images/planet.svg'
import phone from '../../images/phone.svg'
import fire from '../../images/fire.svg'
import people from '../../images/people.svg'
import train from '../../images/train.svg'
import point from '../../images/point.svg'
import build from '../../images/build.svg'

import Text from '../../shared/ui/Text';
import Avatar from '../../shared/ui/Avatar';
import Button from '../../shared/ui/Button';



const BP = { md: 992, sm: 480 };

const Wrap = styled.section`
  position: relative;
  overflow: hidden;
  background: #F8F8FD;
  padding: 24px 0;

  @media (max-width: ${BP.md}px) { padding: 20px 0; }
  @media (max-width: ${BP.sm}px) { padding: 16px 0; }
`;

const Left = styled.img`
  position: absolute;
  pointer-events: none;
  user-select: none;
  left: -40px;
  top: -20px;
  width: clamp(140px, 22vw, 280px);
  height: auto;
  opacity: 0.9;
  z-index: 0;

  @media (max-width: ${BP.sm}px) {
    left: -60px;
    top: 0;
    width: clamp(120px, 34vw, 220px);
    opacity: 0.8;
  }
`;

const Right = styled.img`
  position: absolute;
  pointer-events: none;
  user-select: none;
  right: -60px;
  top: 10px;
  width: clamp(220px, 36vw, 560px);
  height: auto;
  opacity: 0.9;
  z-index: 0;

  @media (max-width: ${BP.md}px) {
    right: -80px;
    top: 20px;
    width: clamp(200px, 42vw, 460px);
  }
  @media (max-width: ${BP.sm}px) {
    right: -100px;
    top: 40px;
    width: clamp(180px, 50vw, 380px);
    opacity: 0.75;
  }
`;

const Content = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 40px;

  padding: 40px 125px;

  @media (max-width: 1200px) { padding: 32px 32px; }
  @media (max-width: ${BP.md}px) { padding: 24px 20px; gap: 28px; }
  @media (max-width: ${BP.sm}px) { padding: 20px 16px; gap: 24px; }
`;

const SubContentBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 24px;

  @media (max-width: ${BP.md}px) {
    flex-direction: column;
    align-items: flex-start;
    gap: 16px;
  }
`

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  
  & > :nth-child(3) {
    margin-inline-start: 12px;
  }

  @media (max-width: 768px) {
    gap: 8px;
    & > :nth-child(3) { margin-inline-start: 8px; }
  }

  @media (max-width: ${BP.md}px) { gap: 10px; }
  @media (max-width: ${BP.sm}px) { gap: 8px; }
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 32px;

  @media (max-width: ${BP.md}px) { gap: 16px; }
  @media (max-width: ${BP.sm}px) {
    gap: 12px;
    align-items: flex-start;
  }
`

const LinksBlock = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 12px;

  a { word-break: break-word; }
`

const LinkBlock = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 4px;
`

const Img = styled.img`
  width: 24px;
  height: 24px;

  @media (max-width: ${BP.sm}px) {
    width: 20px;
    height: 20px;
  }
`

const StatisticsBlock = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 32px;

  @media (max-width: ${BP.md}px) {
    flex-direction: row;
    gap: 20px;
  }
  @media (max-width: 890px) {
    flex-direction: column;
    gap: 16px;
  }
`

const StatisticBlock = styled.div`
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 16px;

  @media (max-width: ${BP.md}px) { flex-direction: column; gap: 12px;}
`

const StatisticImg = styled.img`
  width: 44px;
  height: 44px;
`

const StatinsticInfo = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: ${BP.md}px) { flex-direction: row; gap: 4px;}
`


export default function CarrierHeaderSection() {
  return (
    <Wrap>
      <Left src={leftPattern} alt="" aria-hidden="true" />
      <Right src={rightPattern} alt="" aria-hidden="true" />
      <Content>
        <Text as="span" family='rubik' size={16} weight={400} color='#7C8493'>Головна / Профіль перевізника / Stripe</Text>

        <SubContentBlock>
          <Avatar image={stripe_logo} width='172px' height='171px' />
          <Row>
            <TitleBlock>
              <Text as="span" family='lato' size={48} weight={800} color='#25324B'>Stripe</Text>
              <Button bg='none' border='1px solid #4640DE' padding='4px 12px' width='fit-content' height='34px' fontFamily='Rubik' fontSize='16px' fontWeight='400' fontColor='#4640DE'>43 Поїздок</Button>
            </TitleBlock>

            <LinksBlock>
              <LinkBlock>
                <Img src={planet} alt='link logo' />
                <a href='https://stripe.com'>https://stripe.com</a>
              </LinkBlock>
              <LinkBlock>
                <Img src={phone} alt='phone logo' />
                <a href='#phone'>+38 (073) 555 55 55</a>
              </LinkBlock>
            </LinksBlock>

            <StatisticsBlock>
              <StatisticBlock>
                <StatisticImg src={fire} alt='fire icon' />
                <StatinsticInfo>
                  <Text as="span" family='lato' size={16} weight={400} color='#515B6F'>На ринку від:</Text>
                  <Text as="span" family='lato' size={16} weight={600} color='#25324B'>Травень  31, 2011</Text>
                </StatinsticInfo>
              </StatisticBlock>

              <StatisticBlock>
                <StatisticImg src={people} alt='people icon' />
                <StatinsticInfo>
                  <Text as="span" family='lato' size={16} weight={400} color='#515B6F'>Перевезених пасажирів</Text>
                  <Text as="span" family='lato' size={16} weight={600} color='#25324B'>4000+</Text>
                </StatinsticInfo>
              </StatisticBlock>

              <StatisticBlock>
                <StatisticImg src={train} alt='train icon' />
                <StatinsticInfo>
                  <Text as="span" family='lato' size={16} weight={400} color='#515B6F'>Автопарк</Text>
                  <Text as="span" family='lato' size={16} weight={600} color='#25324B'>8 бусів</Text>
                </StatinsticInfo>
              </StatisticBlock>

              <StatisticBlock>
                <StatisticImg src={point} alt='point icon' />
                <StatinsticInfo>
                  <Text as="span" family='lato' size={16} weight={400} color='#515B6F'>Обслуговуємо</Text>
                  <Text as="span" family='lato' size={16} weight={600} color='#25324B'>8 країн</Text>
                </StatinsticInfo>
              </StatisticBlock>

              <StatisticBlock>
                <StatisticImg src={build} alt='build icon' />
                <StatinsticInfo>
                  <Text as="span" family='lato' size={16} weight={400} color='#515B6F'>Місто</Text>
                  <Text as="span" family='lato' size={16} weight={600} color='#25324B'>Львів</Text>
                </StatinsticInfo>
              </StatisticBlock>
            </StatisticsBlock>


          </Row>
        </SubContentBlock>
      </Content>
    </Wrap>
  );
}
