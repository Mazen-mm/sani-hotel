import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import swipe1 from '../../assets/images/swipe1.jpg'
import swipe2 from '../../assets/images/swipe2.jpg'
import swipe3 from '../../assets/images/swipe3.jpg'
import swipe4 from '../../assets/images/swipe4.jpg'
import swipe5 from '../../assets/images/swipe5.jpg'
import swipe6 from '../../assets/images/swipe6.jpg'



export default function SwiperComponent() {
  return (
    <>
      <Swiper slidesPerView={3} spaceBetween={30} className="container my-5">
        <SwiperSlide className='card h-100'>
            <img src={swipe1} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">SaniAsterias’ <br /> ElegantNew <br /> Residences</h5>
              <p className="card-text">Boasting a luxurious look and feel, in 2025 guests can enjoy
                the very ultimate in sophistication staying in Sani Asterias’ newly renovated chic 
                and homely residences, some of which come with private pools.
              </p>
              <a className='btn-main fade-in-scroll opacity-100' style={{transitionDelay: '0.1s'}} href="#">
                Discover More
              </a>
            </div>
        </SwiperSlide>
        <SwiperSlide className='card h-100'>
            <img src={swipe2} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Sani, aSanctuary <br /> forInspiration</h5>
              <p className="card-text">Discover an extraordinary creative retreat where six remarkable
                artists found inspiration -turning the rhythm of the sea, the whispers of the pines
                and the warmth of connection into unforgettable melodies.
              </p>
              <a className='btn-main fade-in-scroll opacity-100' style={{transitionDelay: '0.1s'}} href="#">
                Discover More
              </a>
            </div>
        </SwiperSlide>
        <SwiperSlide className='card h-100'>
            <img src={swipe3} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">SaniFestival and <br /> SaniGourmet: <br /> TheUltimate <br /> Experience <br /> </h5>
              <p className="card-text">Raising the bar higher every season, this year’s Sani Festival 
                will feature an exciting lineup of globally renowned artists, while Sani Gourmet’s 
                acclaimed chefs are set to thrill the most discerning palates. Stay tuned.
              </p>
              <a className='btn-main fade-in-scroll opacity-100' style={{transitionDelay: '0.1s'}} href="#">
                Discover More
              </a>
            </div>
        </SwiperSlide>
        <SwiperSlide className='card h-100'>
            <img src={swipe4} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">SaniElixirium <br />Wellness Journey</h5>
              <p className="card-text">Introducing Sani Elixirium — a new immersive sanctuary 
                blending ancient wisdom and modern mindfulness. A space to reconnect, reflect 
                and remember what it means to feel whole.
              </p>
              <a className='btn-main fade-in-scroll opacity-100' style={{transitionDelay: '0.1s'}} href="#">
                Discover More
              </a>
            </div>
        </SwiperSlide>
        <SwiperSlide className='card h-100'>
            <img src={swipe5} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">SaniMagazine 2025</h5>
              <p className="card-text">Discover the latest from Sani Resort through the new Sani 
                Magazine 2025, featuring exclusive insights and exciting updates on all things Sani.
              </p>
              <a className='btn-main fade-in-scroll opacity-100' style={{transitionDelay: '0.1s'}} href="#">
                Discover More
              </a>
            </div>
        </SwiperSlide>
        <SwiperSlide className='card h-100'>
            <img src={swipe6} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">Embracing <br />Tranquility: The<br />Renovated Sani<br />Club</h5>
              <p className="card-text">This card has supporting text below as a natural lead-in
                to additional content.
              </p>
              <a className='btn-main fade-in-scroll opacity-100' style={{transitionDelay: '0.1s'}} href="#">
                Discover More
              </a>
            </div>
        </SwiperSlide>
      </Swiper>
    </>
  );
}
