
import React from 'react'
import styleComvideo from './Comvideo.module.css'
import videobg from '../../assets/videos/video.mp4'

export default function HomeSection() {
  return (
    <section>
      <div className={`w-100 ${styleComvideo.posi} position-relative vh-100`}>
        <video className={`${styleComvideo.Comvideo}`} loop autoPlay muted >
          <source src={videobg} type="video/mp4"/>
          <source src={videobg} type="video/webm"/>
          <source src={videobg} type="video/ogg"/>
        </video>
        <div className={`${styleComvideo.textContainer}`}>
          <div className='container h-100 d-flex justify-content-center flex-column'>
              <div className={`${styleComvideo.text1} mt-5`}>
                  <p>A SANCTUARY</p>
                  <p>FULL OF STORIES</p>
                  <p>& EXPERIENCES</p>
              </div>
              <div className={`${styleComvideo.text2} row mt-4`}>
                  <p className='col-11 col-md-6'>
                      A destination that speaks through its rich history, enchanting nature and endless beaches. Where the whispers of ancient Greek philosophers echo through the trees and the breathtaking beauty of the Aegean Sea unfolds before you.
                  </p>
              </div>
          </div>
        </div>
      </div>
    </section>
  )
}

