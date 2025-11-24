import Leftside from './components/Leftside';
import Middle from './components/Middle';
import Rightside from './components/Rightside';

export default function TheResort() {

  return <> 
  <div className='resort text-center py-5'>
    <h6 className='opacity-50 text-uppercase font-bold mt-5'>The Resort</h6>
    <div className="container-fluid px-0">
      <div className="row align-items-center">
        {/* LEFT IMAGE */}
        <div className="col-md-4 p-0">
          <Leftside />
        </div>
        <div className="col-md-4 text-center mt-3 mx-auto">
          <Middle />
        </div>
        {/* RIGHT IMAGE */}
        <div className="col-md-4 p-0">
          <Rightside />
        </div>
      </div>
    </div>
  </div>
  </>
}
