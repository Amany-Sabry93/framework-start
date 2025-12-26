import React from 'react'
import style from './About.module.css'
export default function About() {
  return  <>
  <div className={`row ${style.rowst}`}>
    <div className="inner d-flex flex-column  justify-content-center align-items-center">
      {/* About header */}
      <div className="header">
       <h2 _ngcontent-hgu-c6="" class="text-uppercase mb-3 fs-1 fw-bolder text-center text-white ">about component</h2>
       <div className='mb-3 d-flex justify-content-center align-items-center'>
        <div className={`me-3 ${style.line} bg-white`}></div>
        <i _ngcontent-hgu-c6="" class="text-white fa-solid fa-star"></i>
        <div className={`ms-3 ${style.line} bg-white`}></div>

       </div>
       </div>
       {/* About article */}
       <div className='row w-75' >
        <div className="col-md-6 ">
          <p className='text-white '>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
        <div className="col-md-6">
          <p className='text-white '>Freelancer is a free bootstrap theme created by Route. The download includes the complete source files including HTML, CSS, and JavaScript as well as optional SASS stylesheets for easy customization.</p>
        </div>
       </div>

    
    </div>
    
   

  </div>
  </>
  
}
