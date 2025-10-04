import React from 'react';
import styled from 'styled-components';
import Text from '../../shared/ui/Text';
import Button from '../../shared/ui/Button';

import twitter from '../../images/twitter.svg'
import facebook from '../../images/facebook.svg'
import bus_1 from '../../images/bus_1.png'
import bus_2 from '../../images/bus_2.png'
import bus_3 from '../../images/bus_3.png'
import france from '../../images/France.svg'
import italy from '../../images/Italy.svg'
import germany from '../../images/Germany.svg'
import netherlands from '../../images/Netherlands.svg'
import spain from '../../images/Spain.svg'

const BP = { lg: 1100, md: 992, sm: 480 };

const Section = styled.section`
  background: #fff;
  padding: 32px 0;
  @media (max-width: ${BP.md}px) { padding: 24px 0; }
  @media (max-width: ${BP.sm}px) { padding: 20px 0; }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`;

const Columns = styled.div`
  display: flex;
  gap: 32px;
  align-items: flex-start;

  @media (max-width: ${BP.lg}px) { gap: 24px; }
  @media (max-width: ${BP.md}px) {
    flex-direction: column;
    gap: 24px;
  }
`;

const Main = styled.div`
  flex: 1 1 auto;
  min-width: 0;
`;

const Aside = styled.aside`
  flex: 0 0 360px;
  min-width: 300px;

  @media (max-width: ${BP.md}px) {
    flex: 1 1 auto;
    min-width: 0;
  }
`;

const Socials = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  margin: 12px 0 20px;
`;

const SocialImg = styled.img`
  width: 24px;
  height: 24px;
  margin-right: 16px;
`

const Gallery = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const ImgBox = styled.img`
  width: 100%;
  height: 240px;
  aspect-ratio: 16/9;
  border-radius: 12px;
  overflow: hidden;
  object-fit: cover;
`;

const Card = styled.div`
  background: #fff;
  border: 1px solid #E7EBF6;
  border-radius: 12px;
  padding: 16px;
`;

const Countries = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid #E7EBF6;
`;

const Country = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const Flag = styled.img`
  width: 42px;
  height: 32px;
  border-radius: 2px;
`;

const CalendarCard = styled(Card)`
  margin-top: 16px;
`;

const CalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 4px 0 12px;
`;

const CalBuyRow = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 8px;
`;

const Weekdays = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Weekday = styled.div`
  width: calc((100% - 6px * 6) / 7);
  text-align: center;
  color: #7C8493;
  font-size: 12px;
  padding: 6px 0;
`;

const Days = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
`;

const Day = styled.div`
  width: calc((100% - 6px * 6) / 7);
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ $active }) => ($active ? '#FFF' : '#25324B')};
  border-radius: ${({ $active }) => ($active ? '50%' : '8px')};
  background: ${({ $active }) => ($active ? '#4640DE' : 'transparent')};
  font-weight: ${({ $active }) => ($active ? 700 : 400)};
`;

const AsideBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;


export default function CarrierAboutSection() {
  return (
    <Section>
      <Container>
        <Columns>
          <Main>
            <Text as="h2" family="lato" size={32} weight={800} color="#25324B">
              Опис перевізника
            </Text>

            <Text as="p" family="rubik" size={16} lh={1.7} color="#515B6F" style={{ marginTop: 12 }}>
              Stripe is a software platform for starting and running internet businesses.
              Millions of businesses rely on Stripe’s software tools to accept payments, expand globally,
              and manage their businesses online. Stripe has been at the forefront of expanding internet commerce,
              powering new business models, and supporting the latest platforms,
              from marketplaces to mobile commerce sites. We believe that growing the GDP of the internet is a problem rooted
              in code and design, not finance. Stripe is built for developers, makers, and creators.
              We work on solving the hard technical problems necessary to build global economic
              infrastructure—from designing highly reliable systems to developing advanced machine
              learning algorithms to prevent fraud
            </Text>

            <Text as="h3" family="lato" size={32} weight={800} color="#25324B" style={{ marginTop: 24 }}>
              Ми у соц. мережах
            </Text>

            <Socials>
              <Button
                bg="#fff"
                color="#25324B"
                border="1px solid #E7EBF6"
                radius="8px"
                padding="8px 12px"
                fontSize="14px"
                fontWeight="600"
                fontColor='#4640DE'
              >
                <SocialImg src={twitter} alt='twitter icon' />
                twitter.com/stripe
              </Button>

              <Button
                bg="#fff"
                color="#25324B"
                border="1px solid #E7EBF6"
                radius="8px"
                padding="8px 12px"
                fontSize="14px"
                fontWeight="600"
                fontColor='#4640DE'
              >
                <SocialImg src={facebook} alt='facebook icon' />
                facebook.com/StripeHQ
              </Button>
            </Socials>

            <Gallery>
              <ImgBox src={bus_1} alt='bus image' />
              <ImgBox src={bus_2} alt='bus image' />
              <ImgBox src={bus_3} alt='bus image' />
            </Gallery>
          </Main>

          <Aside>
            <AsideBlock>
              <Card>
                <Text as="h3" family="lato" size={32} weight={800} color="#25324B">
                  Обслуговуємо країни
                </Text>

                <Countries>
                  <Country>
                    <Flag src={france} alt='France flag icon'/>
                    <Text as="span" family="lato" size={16} color="#25324B">Франція</Text>
                  </Country>
                  <Country>
                    <Flag src={italy} alt='Italy flag icon'/>
                    <Text as="span" family="lato" size={16} color="#25324B">Італія</Text>
                  </Country>
                  <Country>
                    <Flag src={germany} alt='Germany flag icon'/>
                    <Text as="span" family="lato" size={16} color="#25324B">Німеччина</Text>
                  </Country>
                  <Country>
                    <Flag src={netherlands} alt='Netherlands flag icon'/>
                    <Text as="span" family="lato" size={16} color="#25324B">Нідерланди</Text>
                  </Country>
                  <Country>
                    <Flag src={spain} alt='Spain flag icon'/>
                    <Text as="span" family="lato" size={16} color="#25324B">Іспанія</Text>
                  </Country>
                </Countries>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 8 }}>
                  <a href="#all" style={{ color: '#4640DE', textDecoration: 'none', fontWeight: 600 }}>
                    Усі країни
                  </a>
                  <span style={{ color: '#4640DE' }}>▾</span>
                </div>
              </Card>

              <CalendarCard>
                <Text as="h3" family="lato" size={32} weight={800} color="#25324B">
                  Календар поїздок
                </Text>

                <CalBuyRow>
                  <Button
                    width='100%'
                    bg='none'
                    color="#4640DE"
                    border="1px dotted #CCCCF5"
                    radius="10px"
                    padding="10px 14px"
                    fontSize="16px"
                    fontWeight="700"
                    fontColor='#4640DE'
                  >
                    + Купити квиток
                  </Button>
                </CalBuyRow>

                <CalHeader>
                  <Text as="span" family="lato" size={12} weight={700} color="#25324B">
                    NOVEMBER 2021
                  </Text>
                  <div style={{ display: 'flex', gap: 12, color: '#4640DE' }}>
                    <button style={{ background: 'transparent', border: 0, cursor: 'pointer' }} aria-label="Prev">‹</button>
                    <button style={{ background: 'transparent', border: 0, cursor: 'pointer' }} aria-label="Next">›</button>
                  </div>
                </CalHeader>

                <Weekdays>
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
                    <Weekday key={d}>
                      <Text as="span" size={12} color="#7C8493">{d}</Text>
                    </Weekday>
                  ))}
                </Weekdays>

                <Days>
                  <Day /><Day as="div">1</Day><Day>2</Day><Day>3</Day><Day>4</Day><Day>5</Day><Day>6</Day>
                  <Day>7</Day><Day>8</Day><Day>9</Day><Day $active>10</Day><Day>11</Day><Day>12</Day><Day>13</Day>
                  <Day>14</Day><Day>15</Day><Day>16</Day><Day>17</Day><Day>18</Day><Day>19</Day><Day>20</Day>
                  <Day>21</Day><Day>22</Day><Day>23</Day><Day>24</Day><Day>25</Day><Day>26</Day><Day>27</Day>
                  <Day>28</Day><Day>29</Day><Day>30</Day><Day /><Day /><Day /><Day />
                </Days>
              </CalendarCard>
            </AsideBlock>
          </Aside>
        </Columns>
      </Container>
    </Section>
  );
}
