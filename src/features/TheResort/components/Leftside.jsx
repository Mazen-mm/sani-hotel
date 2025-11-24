import React from 'react'
import LeftImg1 from '../../../assets/images/leftone.jpg'
import LeftImg2 from '../../../assets/images/lefttwo.jpg'
export default function Leftside() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '500px' }}>
      <img src={LeftImg1} alt="Image 1" className="fadeImage image-1" />
      <img src={LeftImg2} alt="Image 2" className="fadeImage image-2" />
    </div>
  )
}

