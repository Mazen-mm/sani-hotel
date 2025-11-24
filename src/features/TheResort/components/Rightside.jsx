import RightImg1 from '../../../assets/images/rightone.jpg'
import RightImg2 from '../../../assets/images/righttwo.jpg'

export default function Rightside() {

  return (
    <div style={{ position: 'relative', width: '100%', height: '500px' }}>
      <img src={RightImg1} alt="Image 1" className="fadeImage image-1" />
      <img src={RightImg2} alt="Image 2" className="fadeImage image-2" />
    </div>
  );
}

