import React from 'react'
import avatarImg from "../../src/assets/Profile.png"
import TextChanger from './TextChanger'

const Home = () => {
  return (
    <div className='text-white flex w-full jusjtify-between items-start p-10 md:p-20'>
      <div className='md:w-2/4 md:pt-10'>
        <h1 className='text-4xl md:text-5xl flex leading-normal tracking-wide'> Hello,</h1>
        <h1 className=' text-3xl md:text-5xl flex leading-tight tracking-wide'><span className='h-40 md:h-0'><TextChanger/></span></h1>
        <p className='md:mt-30 -mt-10 text-sm md:text-2xl tracking-tight max-w-2xl'> A Creative Technologist & Software Engineer skilled in Graphic Designing , Motion graphics , 2D / 3D animation , Game Development, 3D Artist , Video Editing , VFX and Full Stack Web Development.
        </p>
        <button onClick={() => window.open("https://wa.me/917000335643","_blank")
        } className='mt-5 md:md-10 text-white py-2 px-3 text-sm md:text-lg md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697] shadow-2xl hover:text-yellow-300 cursor-pointer'>Say Hello</button>

      </div>
      <div className='flex items-center justify-between px-10     ml-auto'><img className='mt-5 md:w-72 md:h-72 w-100 h-23 rounded-full object-cover shadow-[-5px_15px_30px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform duration-300' src={avatarImg} alt="Vishal" />
      </div>
    </div>
  )
}

export default Home
