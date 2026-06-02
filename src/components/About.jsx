import React from 'react'
import AboutImg from"../../src/assets/About.png"
import { IoArrowForward } from 'react-icons/io5'

const About = () => {
  return (
    <div id='About' className='text-white md:flex overflow-hidden items-center md:flex-wrap md:justify-center bg-[#384677] shadow-xl mx-0 md:mx-20 bg-opacity-30 rounded-lg p-12'>
        <div>
        <h1 className='text-5xl md:text-7xl text-center mt-2 ' >About</h1>
        <div className='md:flex  flex-col md:flex-row items-center mt-10 gap-50'>
            <img className='md:h-120 rounded-2xl shadow-[-5px_15px_30px_rgba(0,0,0,0.3)] hover:scale-105 transition-transform duration-300' src={AboutImg} alt="About Image" />

            <ul className='mt-10'>

                {/* info--1 */}
                <div className='flex gap-3 py-4'>
                <IoArrowForward size={30} className='mt-1 md:mt-2'/>
                
                <span className='w-96'>
                    <h2 className='text-2xl md:text-3xl leading-normal font-medium'> Full Stack Developer</h2>
                
                <p className='text-sm md:text-md leading-tight mt-3 md:mt-4'>Building responsive and scalable web applications using modern technologies. Experienced in frontend and backend development, creating seamless user experiences and efficient server-side solutions.
                </p>
                </span>
                </div>
                
                {/* info--2 */}
                <div className='flex gap-3 py-4'>
                <IoArrowForward size={30} className='mt-1 md:mt-2'/>

                <span className='w-96'>
                    <h2 className='text-2xl md:text-3xl leading-normal font-medium'> Creative Tecnologist </h2>
                
                <p className='text-sm md:text-md leading-tight mt-3 md:mt-4.5'>Combining creativity and technology to design innovative digital experiences. Passionate about transforming ideas into engaging, user-focused products through design and development.
                </p>
                </span>
                </div>

                {/* info--3 */}
                <div className='flex gap-3 py-4'>
                <IoArrowForward size={30} className='mt-1 md:mt-2'/>

                <span className='w-96'>
                    <h2 className='text-2xl md:text-3xl leading-normal font-medium'> 2D / 3D Designer </h2>
                
                <p className='text-sm md:text-md leading-tight mt-3 md:mt-4'>Creating visually compelling 2D and 3D designs with expertise in modeling, texturing, animation, and rendering. Focused on delivering high-quality visuals for digital and creative projects.
                </p>
                </span>
                </div>


            </ul>
        </div>
      </div>
    </div>
  )
}

export default About
