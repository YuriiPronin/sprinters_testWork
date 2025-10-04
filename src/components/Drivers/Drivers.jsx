import React from "react"
import { styled } from "styled-components"

import Text from "../../shared/ui/Text"
import TeamMemberCard from "../../shared/ui/TeamMemberCard"
import driver_1 from '../../images/driver_1.svg'
import driver_2 from '../../images/driver_2.svg'
import driver_3 from '../../images/driver_3.svg'
import driver_4 from '../../images/driver_4.svg'
import driver_5 from '../../images/driver_5.png'

const BP = { lg: 1100, md: 992, sm: 480 };

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 11px;
`

const Box = styled.div`
  margin: 0 auto;
`

const TitleBlock = styled.div`
  width: 100%;
  display: flex;
  justify-content: space-between;
`

const DriversBlock = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  gap: 16px;

  @media (max-width: ${BP.md}px) { flex-direction: column; }
`

export default function Drivers() {
  return (
    <Container>
      <Box>
      <TitleBlock>
        <Text as="span" family='lato' size={32} weight={800} color='#25324B'>Наші водії</Text>
        <Text as="span" family='rubik' size={16} weight={600} color='#4640DE'>Усі водії (7)</Text>
      </TitleBlock>

      <DriversBlock>
        <TeamMemberCard
          avatar={driver_1}
          name='Олександр'
          experience={5}
          insta='olexandr.insta.com'
          linkedin='olexandr.linkdn.com'
        />

        <TeamMemberCard
          avatar={driver_2}
          name='Володимир'
          experience={7}
          insta='volodia.insta.com'
          linkedin='volodumur.linkdn.com'
        />

        <TeamMemberCard
          avatar={driver_3}
          name='Ірина'
          experience={1}
          insta='irina.insta.com'
          linkedin='irina.linkdn.com'
        />

        <TeamMemberCard
          avatar={driver_4}
          name='Михайло'
          experience={1}
          insta='miha.insta.com'
          linkedin='mihajlo.linkdn.com'
        />

        <TeamMemberCard
          avatar={driver_5}
          name='Юлія'
          experience={2}
          insta='yuli.insta.com'
          linkedin='yuliia.linkdn.com'
        />
      </DriversBlock>
    </Box>
    </Container>
  )
}