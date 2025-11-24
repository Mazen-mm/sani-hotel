import React from 'react'
import Header from './../Header/Header';
import Navbar from '../Navbar/Navbar';
import TheResort from '../TheResort/TheResort';
import Experiences from '../Experiences/Experiences';
import Wellness from '../Wellness/Wellness';
import HomeSection from '../HomeSection/HomeSection';
import Carsol from '../Carsol/Carsol';
import SwiperComponent from '../Swiper/SwiperComponent';

export default function LandingPage() {
  return <>
    <div>
      <Header />
      <Navbar />
      <HomeSection />
      <TheResort />
      <Experiences />
      <Wellness />
      <Carsol />
      <SwiperComponent />
    </div>
  </>
}
