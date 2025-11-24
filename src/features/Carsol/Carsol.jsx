
import React, { useState } from 'react'
import styleComvideo from './Comvideo.module.css'
import img1 from '../../assets/images/1.jpg'
import img2 from '../../assets/images/2.jpg'
import img3 from '../../assets/images/3.jpg'
import img4 from '../../assets/images/4.jpg'


export default function Carsol() {
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [btnNext, setbtnNext] = useState({ a: 0, b: 0 });
  
  function handleMouseMove(e) {
    const x = e.clientX
    const y = e.clientY
    setPos({ x, y })
  }

  function handleMouseMoveNext(e) {
    const a = e.clientX
    const b = e.clientY
    setbtnNext({ a, b })
  }

  return (
    <>
      <section className={`${styleComvideo.up} my-5`}>
        <div id="carouselExampleCaptions" className="carousel slide" data-bs-ride="carousel" >
          <div className={`carousel-indicators ${styleComvideo.allButton}`}>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="1" aria-label="Slide 2"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="2" aria-label="Slide 3"></button>
            <button type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide-to="3" aria-label="Slide 4"></button>
          </div>
            <div className={`${styleComvideo.item} carousel-inner h-100 `}>
                <div className="carousel-item active position-relative">
                    <img src={img1} className="d-block w-100" alt="img1"/>
                    <div className=" w-100 carousel-caption position-absolute top-50 start-50 translate-middle">
                        <div className={`${styleComvideo.titleBox} d-flex justify-content-center align-items-center flex-md-column gap-1 gap-md-0`}>
                            <p>Special</p>
                            <p>Offers</p>
                        </div>
                        <div className='my-3'>
                            <p className='m-0'>Enjoy unique benefits when you book</p>
                            <p>ahead of time</p>
                        </div>
                        <p className={`${styleComvideo.styleLinks}`}>Discover More</p>
                    </div>
                </div>
                <div className="carousel-item position-relative">
                    <img src={img2} className="d-block w-100" alt="img2"/>
                    <div className=" w-100 carousel-caption position-absolute top-50 start-50 translate-middle">
                        <div className={`${styleComvideo.titleBox} d-flex justify-content-center align-items-center flex-md-column gap-1 gap-md-0`}>
                            <p>Free Full</p>
                            <p>Board</p>
                        </div>
                        <div className='my-3'>
                            <p className='m-0'>A complimentary upgrade at Sani Beach</p>
                            <p>and Sani Club</p>
                        </div>
                        <p className={`${styleComvideo.styleLinks}`}>Free Full Board</p>
                    </div>
                </div>
                <div className="carousel-item position-relative">
                    <img src={img3} className="d-block w-100" alt="img3"/>
                    <div className=" w-100 carousel-caption position-absolute top-50 start-50 translate-middle">
                        <div className={`${styleComvideo.titleBox} d-flex justify-content-center align-items-center flex-md-column gap-1 gap-md-0`}>
                            <p>Free </p>
                            <p>Transfers</p>
                        </div>
                        <div className='my-3'>
                            <p>For stays of 5 nights or more</p>
                        </div>
                        <p className={`${styleComvideo.styleLinks}`}>Discover More</p>
                    </div>
                </div>
                <div className="carousel-item position-relative">
                    <img src={img4} className="d-block w-100" alt="img4"/>
                    <div className=" w-100 carousel-caption position-absolute top-50 start-50 translate-middle">
                        <div className={`${styleComvideo.titleBox} d-flex justify-content-center align-items-center flex-column gap-1 gap-md-0`}>
                            <p>Children </p>
                            <p>Stay Free</p>
                        </div>
                        <div className='my-3'>
                            <p className='m-0'>We welcome little ones to experience</p>
                            <p className='m-0'>the magical kingdom of Sani and its</p>
                            <p>surrounding nature</p>
                        </div>
                        <p className={`${styleComvideo.styleLinks}`}>Discover More</p>
                    </div>
                </div>
            </div>
            {/* previous 👈 */}
            <button onMouseMove={handleMouseMove} className={`carousel-control-prev ${styleComvideo.btnprev}`} type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="prev">
                <div className={`${styleComvideo.previous}`}
                      style={{
                        left: pos.x - 50 + "px",
                        top:  pos.y - 160 + "px"
                    }}
                    >
                    PREVIOUS
                </div>
                <span className="visually-hidden">Previous</span>
            </button>
            {/* next 👉 */}
            <button onMouseMove={handleMouseMoveNext} className={`carousel-control-next ${styleComvideo.btnnext}`} type="button" data-bs-target="#carouselExampleCaptions" data-bs-slide="next">
                <div className={`${styleComvideo.next}`}
                      style={{
                        left: btnNext.a - 858 + "px",
                        top:  btnNext.b - 160 + "px"
                        
                    }}
                    >
                    NEXT
                </div>
                <span className="visually-hidden">Next</span>
            </button>
        </div>
    </section> 
    </>
  )
}

