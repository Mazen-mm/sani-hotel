import React, { useRef, useEffect, useState } from 'react'
import experienceBackground from '../../assets/images/expBG.jpg'
import experienceLayer from '../../assets/images/expLayer.jpg'
import ScrollFadeWrapper from '../../shared/ScrollFadeWrapper'
import styles from './Experiences.module.css'

export default function Experiences() {
  const containerRef = useRef(null)
  const [isGrey, setIsGrey] = useState(false)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    // Use IntersectionObserver so we can detect when ~30% of the component is visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          setIsGrey(entry.intersectionRatio >= 0.3)
        })
      },
      { threshold: Array.from({ length: 101 }, (_, i) => i / 100) }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  // measure element position/size so overlay can cover full viewport width
  // No portal measurement needed: overlay will be positioned inside the wrapper

  // Use CSS classes (defined in App.css) instead of inline style objects

  return (
    <>
      <div ref={containerRef} className={`${styles.outer} my-5 py-5 vh-100 d-flex align-items-center`}>
        <div className={`${styles.overlay} ${isGrey ? styles.overlayVisible : ''}`} />
        <div className='row w-75 mx-auto justify-content-between' >
          <div className={`col-md-7 col-sm-12 ${styles.content}`}>
            <div className="position-relative">
              <img src={experienceBackground} alt="" className="w-100 d-block" />
              <img src={experienceLayer} alt="" className="lay" />
            </div>
          </div>
          <div className={`col-md-5 col-sm-12 px-5 ${styles.content}`}>
            <ScrollFadeWrapper>
              <p className='fade-in-scroll text-uppercase opacity-50 fs-3' 
                style={{transitionDelay: '0.1s'}}>
                  Experiences
              </p>
              <p style={{fontSize : '40px' , transitionDelay: '0.1s'}} className='fade-in-scroll'>
                A SANCTUARY OF <span className="fst-italic">ADVENTURES</span>
              </p>
              <p className='fade-in-scroll fw-lighter' style={{transitionDelay: '0.1s'}}>
                Discover a resort where possibilities are endless. Whether it’s scuba diving, beekeeping, 
                bird watching, waterskiing – inspiration is found at every turn. Hone your game at world 
                class facilities; including the Rafa Nadal Tennis Center, Bear Grylls Survival Academy, 
                Chelsea Football FC Academy or Sani Treetop Adventure. Or if you want space, explore 
                Sani Resort’s 1,000 acres of unspoilt wilderness by bike.
              </p>
              <a className='btn-main fade-in-scroll' style={{transitionDelay: '0.1s'}} href="#">
                Explore More
              </a>
            </ScrollFadeWrapper>
          </div>
        </div>
      </div>
    </>
  )
}
