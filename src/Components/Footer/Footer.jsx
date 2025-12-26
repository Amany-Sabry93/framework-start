import React from 'react'
import style from './Footer.module.css'
export default function Footer() {
  return  <>
  <div className={`container-fluid py-5 ${style.containerbg}`}>
    <div className="row py-5 ">
        <div className="col-md-4">
            <h3 className='fs-3 fw-medium text-center text-white'>LOCATION</h3>
            <p className='text-center text-white'>2215 John Daniel Drive</p>
            <p className='text-center text-white'>Clark, MO 65243</p>
        </div>
        <div className="col-md-4">
            <h3 className='fs-3 fw-medium text-center text-white '>AROUND THE WEB</h3>
            <div className="icons d-flex   justify-content-center ">
                <div className={style.icon}>
                    <i class="fa-brands fa-facebook-f"></i>
                </div>
                <div className={style.icon}>
                    <i class="fa-brands fa-twitter"></i>
                </div>
                <div className= {style.icon}>
                    <i class="fa-brands fa-linkedin-in"></i>
                </div>
                  <div className={style.icon}>
                    <i class="fa-solid fa-globe"></i>
                  </div>
            </div>
        </div>
        <div className="col-md-4"> 
            <h3 className='text-white fs-3 fw-medium text-center'>ABOUT FREELANCER</h3>
            <p className='text-white text-center '>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
        </div>

    </div>
   
  </div>
   <div className={` container-fluid py-3 ${style.footer}`}>
        <p className='text-white text-center '>Copyright © Your Website 2021</p>
    </div>
  </>
  
}
