import React from 'react';
import { createGlobalStyle } from 'styled-components';

import Header from './components/Header';
import CarrierIntro from './components/CarrierIntro/CarrierIntro'
import CarrierAbout from './components/CarrierAbout/CarrierAbout'
import Drivers from './components/Drivers/Drivers'
import Services from './components/Services/Services'
import TestimonialsSection from './components/TestimonialsSection/TestimonialsSection'
import Footer from './components/Footer/Footer'

const GlobalStyle = createGlobalStyle`
  *,*::before,*::after { box-sizing: border-box; }
  html, body, #root { height: 100%; }
  body {
    margin: 0;
    font-family: 'Roboto', 'Rubik', 'Lato', system-ui, -apple-system, sans-serif;
    background: #FFF;
    color: #E6E8EC;
  }
`;

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Header />
      <CarrierIntro />
      <CarrierAbout />
      <Drivers />
      <Services />
      <TestimonialsSection />
      <Footer />
    </>
  );
}
