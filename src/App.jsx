
import './App.css'
import Home from './Home'
import About from './About'

function App() {
  return (
    <div className='navbar'>
          <div className="myname">
            <p><b>Yuvaram Chandrasekaran</b></p>
          </div>
          <div className='nav-links'>
            <a className="home1 nav-link text-decoration-none m-4 " href="">Home</a>
            <a className="home2 nav-link text-decoration-none m-4" href="">About</a>
            <a className="home3 nav-link text-decoration-none m-4" href="">Skills</a>
            <a className="home4 nav-link text-decoration-none m-4" href="">Education</a>
            <a className="home5 nav-link text-decoration-none m-4" href="">Project</a>
            <a className="home6 nav-link text-decoration-none m-4" href="">Contact Me</a>
          </div>
          <section id='home' className='home-section'>
            <Home/>
          </section>
          <section id='about' className='about-section'>
            <About/>
          </section>     
        
    </div>
    
    
  )
}

export default App
