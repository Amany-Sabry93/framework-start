import React from 'react'
import style from './Startframe.module.css'
import logo from "../../assets/avataaars.svg"
export default function Startframe() {
  return  <>
  <div className={`row  ${style.rowbg}`}>
    <div className="col-md-12">
        <div className="inner d-flex flex-column  justify-content-center align-items-center">
            {/*  logo image */}
          <img className={style.imgw} src={logo} alt="website logo" />
          {/* header */}
    <h2 className='text-uppercase mb-3 fs-1 fw-bold text-white'>start Framework</h2>
     <div className='d-flex justify-content-center align-items-center mb-3 '>
         <div className={`line me-3 bg-white ${style.line} `}></div>
         <i _ngcontent-hgu-c6="" class=" text-white fa-solid fa-star"></i>
         <i _ngcontent-hgu-c6="" class=" text-white fa-solid fa-star"></i>
         <div className={`line ms-3 bg-white ${style.line} `} ></div>
     </div>
{/* footer */}
<div _ngcontent-hgu-c17="" className='text-white'>Graphic Artist - Web Designer - Illustrator</div>
      </div>
    </div>
  </div>
  </>
  
}
