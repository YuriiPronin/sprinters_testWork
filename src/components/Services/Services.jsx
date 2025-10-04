import React from "react"
import { styled } from "styled-components"

import Text from "../../shared/ui/Text";
import conditioneer from '../../images/conditioneer.svg'
import wifi from '../../images/wifi.svg'
import tv from '../../images/tv.svg'
import wc from '../../images/wc.svg'
import seat from '../../images/seat.svg'
import care from '../../images/care.svg'

const BP = { lg: 1100, md: 992, sm: 480 };

const Box = styled.div`
  display: flex;
  width: 100%;
`

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin: 0 auto;
`
const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

const ServicesBlock = styled.div`
  display: flex;
  flex-direction: row;
  gap: 32px;

  @media (max-width: ${BP.md}px) { flex-direction: column; }
`

const ServiceBlock = styled.div`
  display: flex;
  flex-direction: row;
  gap: 16px;
`

const ServiceImg = styled.img`
  width: 48px;
  height: 48px;
`

export default function Services() {
  return (
    <Box>
      <Container>
        <TitleBlock>
          <Text as="span" family='lato' size={32} weight={800} color='#25324B'>Сервіс</Text>
          <Text as="span" family='rubik' size={16} weight={400} color='#515B6F'>Найкращі умови для вашого комфорту</Text>
        </TitleBlock>

        <ServicesBlock>
          <ServiceBlock>
            <ServiceImg src={conditioneer} alt='conditioneer icon' />
            <Text as="span" family='lato' size={24} weight={800} color='#25324B'>Кондиціонер</Text>
          </ServiceBlock>

          <ServiceBlock>
            <ServiceImg src={wifi} alt='wifi icon' />
            <Text as="span" family='lato' size={24} weight={800} color='#25324B'>Wi-Fi</Text>
          </ServiceBlock>

          <ServiceBlock>
            <ServiceImg src={tv} alt='tv icon' />
            <Text as="span" family='lato' size={24} weight={800} color='#25324B'>TV</Text>
          </ServiceBlock>

          <ServiceBlock>
            <ServiceImg src={wc} alt='wc icon' />
            <Text as="span" family='lato' size={24} weight={800} color='#25324B'>Туалет</Text>
          </ServiceBlock>

          <ServiceBlock>
            <ServiceImg src={seat} alt='seats icon' />
            <Text as="span" family='lato' size={24} weight={800} color='#25324B'>Зручні сидіння</Text>
          </ServiceBlock>

          <ServiceBlock>
            <ServiceImg src={care} alt='pets care icon' />
            <Text as="span" family='lato' size={24} weight={800} color='#25324B'>Перевозимо тварин</Text>
          </ServiceBlock>
        </ServicesBlock>
      </Container>
    </Box>
  )
}