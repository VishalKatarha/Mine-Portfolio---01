import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Expirence from './components/Expirence'
import Projects from './components/Projects/Projects'
import Footer from './components/Footer'

const App = () => {
  return (
    <div  className='bg-[#171d32] h-auto w-full overflow-hidden'>
       <Navbar/>
       <Home/>
       <About/>
       <Expirence/>
       <Projects/>
       <Footer/>
    </div>
  )
}

export default App
