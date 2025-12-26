import React, { useEffect } from 'react'
import style from './Portfolio.module.css'
import poert1 from '../../assets/poert1.png'
import port2 from '../../assets/port2.png'
import port3 from '../../assets/port3.png'
import { useState } from 'react'
export default function Portfolio() {
  const[imageSelected,setImageSelected]=useState(null)
  return  <>
  {/*============ portfolio header===== */}
  <div className="header pt-4">
    <h2 _ngcontent-hgu-c6="" class="text-uppercase mb-3 fs-1 fw-bolder text-center">portfolio component</h2>
    <div className='mb-3 d-flex justify-content-center align-items-center'>
      <div className={`me-3 ${style.line}`}></div>
      <i _ngcontent-hgu-c6="" class="fa-solid fa-star"></i>
      <div className={`ms-3 ${style.line}`}></div>
    </div>
  </div>
  {/* ============================= */}
  {/*======== portfolio-images====== */}
  <div className="container">
  <div className="row g-5 mb-4">
    {/* image 1 */}
    <div className="col-md-4">
      <div  className="image position-relative">
        <img   className='w-100 d-block rounded-3'  src={poert1} alt="" />
        <div onClick={()=>{
          setImageSelected(poert1)

        }} className={` d-flex justify-content-center align-items-center rounded-3 ${style.layer}`}>
          <i _ngcontent-hgu-c19="" class="text-white fa-solid fa-plus fa-6x"></i>
        </div>
        </div> 
    </div>
    {/* image 2 */}
    <div className="col-md-4">
        <div   className="image position-relative">
        <img   className='w-100 d-block rounded-3'  src={port2} alt="" />
        <div onClick={()=>{
          setImageSelected(port2)

        }} className={` d-flex justify-content-center align-items-center rounded-3 ${style.layer}`}>
          <i _ngcontent-hgu-c19="" class="text-white fa-solid fa-plus fa-6x"></i>
        </div>
        </div> 
    </div>
    {/* image 3 */}
    <div className="col-md-4">
       <div className="image position-relative">
        <img   className='w-100 d-block rounded-3'  src={port3} alt="" />
        <div onClick={()=>{
          setImageSelected(port3)

        }}  className={` d-flex justify-content-center align-items-center rounded-3 ${style.layer}`}>
          <i _ngcontent-hgu-c19="" class="text-white fa-solid fa-plus fa-6x"></i>
        </div>
        </div> 
      </div>
      {/* image 4 */}
    <div className="col-md-4">
       <div  className="image position-relative">
        <img   className='w-100 d-block rounded-3'  src={poert1} alt="" />
        <div  onClick={()=>{
          setImageSelected(poert1)

        }} className={` d-flex justify-content-center align-items-center rounded-3 ${style.layer}`}>
          <i _ngcontent-hgu-c19="" class="text-white fa-solid fa-plus fa-6x"></i>
        </div>
        </div> 
    </div>
    {/* image 5 */}
    <div className="col-md-4">
        <div   className="image position-relative">
        <img className='w-100 d-block rounded-3'  src={port2} alt="" />
        <div  onClick={()=>{
          setImageSelected(port2)

        }}  className={` d-flex justify-content-center align-items-center rounded-3 ${style.layer}`}>
          <i _ngcontent-hgu-c19="" class="text-white fa-solid fa-plus fa-6x"></i>
        </div>
        </div> 
    </div>
    {/* image 6 */}
    <div className="col-md-4">
        <div className="image position-relative">
        <img   className='w-100 d-block rounded-3'  src={port3} alt="" />
        <div onClick={()=>{
          setImageSelected(port3)

        }}  className={` d-flex justify-content-center align-items-center rounded-3 ${style.layer}`}>
          <i _ngcontent-hgu-c19="" class="text-white fa-solid fa-plus fa-6x"></i>
        </div>
        </div> 
    </div>

    
  </div>
  </div>
  {/* ============================== */}
  {/*========= Overlay Container===== */}
  {imageSelected&&(<div id='lightBoxContainer'
   className={`${style.overlay} d-flex  justify-content-center align-items-center position-fixed top-0 bottom-0 start-0 end-0`} 
  onClick={()=>setImageSelected(null)}>
    <img src={imageSelected} className={style.box}/>
    </div>)}


  {/* ============================== */}

  </>
  
}
