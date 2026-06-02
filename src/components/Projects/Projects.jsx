import React from 'react'
import ProjectCard from './ProjectCard'
import Bcard from '../../assets/businesscard01.jpg'
import P from '../../assets/product02.jpg'
import Motion from '../../assets/motion.jpg'

const Projects = () => {
  return (
    <div id='Projects' className='p-10 md:p-24 text-white md:-mt-35'>
      <h1 className=' text-center text-4xl md:text-6xl text-white'>Projects</h1>
      <div className=' mt-5 py-12 px-8 flex flex-wrap gap-7 md:gap-15 justify-center'>
        <ProjectCard
        title="3D Projects"
        main="A creative 3D project showcasing modeling, texturing, lighting, and rendering skills. Built with attention to detail to achieve realistic visuals."
        img={P}
        />

        <ProjectCard
        title="Motion Graphics"
        main="A dynamic motion graphics project featuring smooth animations and visual effects to create engaging content for various media platforms."
        img={Motion}
        />

        <ProjectCard
        title="Design Projects"
        main="A collection of design projects demonstrating creativity and attention to detail. Includes UI/UX design, branding, and visual identity work."
        img={Bcard}
        />
      </div>
    </div>
  )
}

export default Projects
