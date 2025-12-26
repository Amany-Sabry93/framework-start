import React from 'react'
import style from './Contact.module.css'
export default function Contact() {
  return  <>
  {/*=========== Contact Header================ */}
  <div className="header pt-4">
      <h2 _ngcontent-hgu-c6="" class="text-uppercase mb-3 fs-1 fw-bolder text-center">conatct section</h2>
      <div className='mb-3 d-flex justify-content-center align-items-center'>
        <div className={`me-3 ${style.line}`}></div>
        <i _ngcontent-hgu-c6="" class="fa-solid fa-star"></i>
        <div className={`ms-3 ${style.line}`}></div>
      </div>
    </div>
    {/* ============================================ */}
    {/* ===================Contact Form============== */}
    <div className="container   d-flex justify-content-center align-items-center">
        <div className={` ${style.form}  mt-5 p-3 `}>
            {/* User Name */}
         <div className={style.field}>
            <input type="text" name="userName" id="userName" placeholder=' ' className=' form-control  '  />
          <label htmlFor="userName" > userName  </label>
         </div>
              {/* User Age */}
            <div className={style.field}>
                <input type="number" name="userAge" id="userAge" placeholder=' ' className=' form-control  '  />
             <label htmlFor="userAge"  > userAge  </label>
            </div>
            {/* User Email */}
            
          <div className={style.field}>
              <input type="email" name="userEmail" id="userEmail" placeholder=' ' className=' form-control  '  />
           <label htmlFor="userEmail"> userEmail  </label>
            </div>
            {/* User password */}
          <div className={style.field}>
               
            <input type="password" name="userPassword" id="userPassword" placeholder=' ' className=' form-control  '  />
        <label htmlFor="userPassword" > userPassword  </label>
          </div>
          {/* button */}
          <button className={`btn text-white  mb-3 ${style.buttonST}`}>send Message</button>

        </div>
        

        
        
    </div>




  </>
  
}
