import React from 'react';
import styled from 'styled-components';
import Text from '../../shared/ui/Text';
import Button from '../../shared/ui/Button';
import Avatar from '../../shared/ui/Avatar';

import user1 from '../../images/user_1.png';
import user2 from '../../images/user_2.png';

const BP = { md: 992, sm: 480 };

const Section = styled.section`
  background: #F8F8FD;
  padding: 40px 0;

  @media (max-width: ${BP.md}px) { padding: 32px 0; }
  @media (max-width: ${BP.sm}px) { padding: 24px 0; }
`;

const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`;

const Columns = styled.div`
  display: flex;
  gap: 40px;
  align-items: flex-start;

  @media (max-width: 1200px) { gap: 28px; }
  @media (max-width: ${BP.md}px) {
    flex-direction: column;
    gap: 24px;
  }
`;

const Info = styled.div`
  flex: 0 1 420px;
  min-width: 280px;

  @media (max-width: ${BP.md}px) {
    flex: 1 1 auto;
    min-width: 0;
  }
`;

const TitleRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px 10px;
  align-items: baseline;
`;

const CtaWrap = styled.div`
  margin-top: 20px;
`;

const Cards = styled.div`
  flex: 1 1 auto;
  min-width: 0;

  display: flex;
  flex-direction: row;
  gap: 24px;

  @media (max-width: ${BP.sm}px) {
    gap: 16px;
    flex-wrap: wrap;
  }
`;

const Card = styled.div`
  flex: 1 1 360px;
  min-width: 280px;
  background: #fff;
  border: 1px solid #E7EBF6;
  border-radius: 16px;
  box-shadow: 0 10px 30px rgba(43,54,116,.12);
  padding: 16px;

  display: flex;
  flex-direction: column;
  gap: 12px;

  @media (max-width: ${BP.md}px) {
    flex: 1 1 100%;
  }
`;

const CardHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;

const NameBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
`;

const Meta = styled.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
`;

const Stars = styled.div`
  display: flex;
  gap: 6px;
  margin-top: 6px;
  color: #3554D1;
`;

const Dots = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-top: 16px;
`;

const Dot = styled.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({ $active }) => ($active ? '#4640DE' : '#D7DBEF')};
`;


const data = [
  {
    id: 1,
    avatar: user1,
    name: 'Ben Yardley',
    route: 'Київ - Кишинів',
    date: '1 May 2023',
    text:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
    rating: 5,
  },
  {
    id: 2,
    avatar: user2,
    name: 'Craig Martin',
    route: 'Львів - Париж',
    date: '1 May 2023',
    text:
      'Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor. Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor.',
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <Section>
      <Container>
        <Columns>
          <Info>
            <TitleRow>
              <Text as="h2" family="rubik" weight={800}
                    size="clamp(24px, 2.2vw + 12px, 40px)" color="#25324B">
                Що
              </Text>
              <Text as="h2" family="rubik" weight={800}
                    size="clamp(24px, 2.2vw + 12px, 40px)" color="#2F80FF">
                кажуть люди?
              </Text>
            </TitleRow>

            <Text as="p" family="roboto" size={16} lh={1.7} color="#515B6F" style={{ marginTop: 12 }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
              incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
              exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </Text>

            <CtaWrap>
              <Button
                bg="linear-gradient(90deg, #5B8CFF 0%, #4640DE 100%)"
                color="#FFFFFF"
                radius="10px"
                padding="12px 18px"
                fontSize="16px"
                fontWeight="700"
              >
                Залишити відгук
              </Button>
            </CtaWrap>
          </Info>

          <div style={{ flex: 1 }}>
            <Cards>
              {data.map((it) => (
                <Card key={it.id}>
                  <CardHeader>
                    <Avatar image={it.avatar} width="44px" height="44px" />
                    <NameBlock>
                      <Text as="div" family="rubik" size={18} weight={800} color="#25324B">
                        {it.name}
                      </Text>
                      <Meta>
                        <Text as="span" family="lato" size={14} weight={700} color="#2F80FF">
                          {it.route}
                        </Text>
                        <Text as="span" family="lato" size={12} color="#7C8493">
                          {it.date}
                        </Text>
                      </Meta>
                    </NameBlock>
                  </CardHeader>

                  <Text as="p" family="roboto" size={16} lh={1.7} color="#515B6F">
                    {it.text}
                  </Text>

                  <Stars aria-label={`${it.rating} з 5`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </Stars>
                </Card>
              ))}
            </Cards>

            <Dots>
              <Dot />
              <Dot $active />
              <Dot />
              <Dot />
              <Dot />
              <Dot />
            </Dots>
          </div>
        </Columns>
      </Container>
    </Section>
  );
}
