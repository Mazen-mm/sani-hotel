import ScrollFadeWrapper from "../../../shared/ScrollFadeWrapper";

export default function Middle() {
  return (
  <div>
    <ScrollFadeWrapper>
      <p className="fs-1 title-black fade-in-scroll" style={{transitionDelay: '0.1s'}}>FIVE</p>
      <p className="fs-1 title-black fade-in-scroll" style={{transitionDelay: '0.2s'}}>HOTELS</p>
      <p className="fs-1 title-gold fade-in-scroll" style={{transitionDelay: '0.3s'}}>ONE</p>
      <p className="fs-1 title-gold mb-4 fade-in-scroll" style={{transitionDelay: '0.4s'}}>RESORT</p>
      <p className="desc fade-in-scroll" style={{transitionDelay: '0.5s'}}>
        Set at the heart of three natural worlds, Sani Resort is an enchanting
        paradise with a captivating spirit.
      </p>
      <p className="desc mt-3 fade-in-scroll" style={{transitionDelay: '0.6s'}}>
        Where the visions of five unique hotels intertwine to create an award
        winning 5* resort like no other.
      </p>
      <a className='btn-main fade-in-scroll' href="#" style={{transitionDelay: '1.3s'}}>
        Choose Yours
      </a>
    </ScrollFadeWrapper>
  </div>
  )
}
