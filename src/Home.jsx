import React from 'react'
import "./Home.css"

function Home() {
  return (
    <div>
          <div className='leftside' >
            <div className='lingit'>
              <a className='Linked nav-link text-decoration-none' href=''>Linked<i class="bi bi-linkedin"></i></a>
              <a className='github nav-link text-decoration-none' href="">Github<i class="bi bi-github"></i></a>
            </div>
            <h3 className='head'><b>
                Hi, I'm Yuvaram Chandrasekaran...</b></h3>
                <h4 className='grey'>Artificial Intelligence | Machine learning Student</h4>
                <p className='para'>Building scalable web applications using React and Python.<br></br> 
                Also buliding chatbots using AI and ML</p>
                <img  className='profilepic' src="./src/assets/_DSC4833.jpg" alt="My profile photo" />
                <button className="contact">Contact Me<i className="bi bi-send-fill ms-2"></i></button>
                <div className='scroll'>
                  <a className='nav-link text-decoration-none' href=''><i class="bi bi-mouse icon1"></i> Scroll down<i class="bi bi-arrow-down icon2"></i></a>
                </div>
            </div>
    </div>

)

}

export default Home
