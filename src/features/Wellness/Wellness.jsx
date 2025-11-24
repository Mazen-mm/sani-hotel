import React from 'react'
import wellnessImage from '../../assets/images/yedSquare.jpg';
import wellnessVideo from '../../assets/videos/wellness.mp4'
import ScrollFadeWrapper from '../../shared/ScrollFadeWrapper';

export default function Wellness() {
  return (
    <div className='row vh-100'>
      <div className='col-md-6 col-sm-12 h-100 p-0'>
        <div className='position-relative w-100 h-100'>
          <img className='w-100 h-100' src={wellnessImage} alt="Wellness Spa" />
          <ScrollFadeWrapper>
            <video className='wellnessVid fade-in-scroll' style={{transitionDelay: '0.1s'}} loop autoPlay muted >
              <source src={wellnessVideo} type="video/mp4"/>
              <source src={wellnessVideo} type="video/webm"/>
              <source src={wellnessVideo} type="video/ogg"/>
            </video>
          </ScrollFadeWrapper>
        </div>
      </div>
      <div className='col-md-5 col-sm-12 h-100 p-5'>
        <div className='w-75 mx-auto d-flex flex-column justify-content-center h-100'>
        <ScrollFadeWrapper>
          <p className='text-uppercase opacity-50 fs-3 fade-in-scroll' style={{transitionDelay: '0.1s'}}>Wellness</p>
          <p style={{fontSize : '40px' , transitionDelay: '0.1s'}} className='fade-in-scroll'>
            A SANCTUARY FOR THE <span className="fst-italic">SOUL</span>
          </p>
          <p className='fw-lighter fade-in-scroll' style={{transitionDelay: '0.1s'}}>
            Sani Resort is a place offering countless nature-based experiences.
            Explore a variety of options, including fitness, sports, and outdoor adventures. 
            Choose from yoga, Pilates, spa treatments, meditation, forest walks, and a host of other 
            activities. It's the perfect way to nurture both body and mind.
          </p>
          <a className='btn-main fade-in-scroll' style={{transitionDelay: '0.1s'}} href="#">Explore Activities</a>
        </ScrollFadeWrapper>
        </div>
      </div>
    </div>
  )
}
