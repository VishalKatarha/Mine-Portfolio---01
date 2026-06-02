import React from 'react'
import { CiLinkedin } from 'react-icons/ci'
import { FaGithub } from 'react-icons/fa'
import { MdOutlineEmail } from 'react-icons/md'

const Footer = () => {
  return (
    <div id='Contact' className='flex justify-around bg-[#465697] text-white p-10 md:p-12 items-center -mt-10'>

        <div>
            <h1 className='text-4xl md:text-6xl font-medium'>Contact</h1>
            <h3 className='text-sm md:text-2xl font-normal'> Feel Free to reach out !</h3>

        </div> 

        <ul className='text-sm md:text-xl'>


            <li> <a href="mailto:kartikkatarha@gmail.com" className='flex gap-1 items-center hover:text-yellow-300 cursor-pointer'>
                <MdOutlineEmail size={20}/>
                Gmail
                </a>
            </li>


            <li className='flex gap-1 items-center hover:text-yellow-300 cursor-pointer'>
                <CiLinkedin size={20}/>
                <a
                    href="https://www.linkedin.com/in/vishal-katarha-4b8422298/"
                    target="_blank"
                    rel="noopener noreferrer">
                    LinkedIn
                </a>
            </li>


            <li className='flex gap-1 items-center hover:text-yellow-300 cursor-pointer'>
                <FaGithub size={18}/>
                <a
                    href="https://github.com/VishalKatarha"
                    target="_blank"
                    rel="noopener noreferrer">
                    GitHub
                </a>
            </li>
        </ul>
    </div>
  )
}

export default Footer
