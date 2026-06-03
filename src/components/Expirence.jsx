import React from 'react'
import htmlLogo from "../assets/logos/html.png";
import cssLogo from "../assets/logos/css.png";
import javascriptLogo from "../assets/logos/javascript.png";
import figmaLogo from "../assets/logos/figma.png";
import premiereLogo from "../assets/logos/premiere-pro.png";
import afterEffectsLogo from "../assets/logos/after-effects.png";
import davinciLogo from "../assets/logos/davinci-resolve.png";
import blenderLogo from "../assets/logos/blender.png";
import mayaLogo from "../assets/logos/maya.png";
import illustratorLogo from "../assets/logos/illustrator.png";
import reactLogo from "../assets/logos/reactjs.png";
import nodejsLogo from "../assets/logos/nodejs.png";
import Logo from "../assets/Logo.png";

const Expirence = () => {
  return (
    <div id='Expirence' className='p-10 md:p-24'>
        <h1 className='text-4xl text-center md:text-6xl text-white'>Expirence</h1>


        <div className='flex flex-wrap items-center justify-around'>

            <div className='mt-12 ml-12 md:ml-0 flex flex-wrap md:w-2/5 gap-8 md:p-12 py-10'>

                <span className='p-4 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={htmlLogo} alt="HTML" className='w-15 h-15' />
                </span>

                <span className='p-5 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={cssLogo} alt="css" className='w-13 h-14' />
                </span>

                <span className='p-7 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={javascriptLogo} alt="javascript" className='w-9 h-10' />
                </span>

                <span className='p-4 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={figmaLogo} alt="Figma" className='w-15 h-15' />
                </span>

                <span className='p-3.5 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={premiereLogo} alt="Adobe Premiere Pro" className='w-16 h-16' />
                </span>

                <span className='p-3.5 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={afterEffectsLogo} alt="After Effects" className='w-16 h-16' />
                </span>

                <span className='p-5.5 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={davinciLogo} alt="DaVinci Resolve" className='w-12 h-12' />
                </span>

                <span className='p-5 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={blenderLogo} alt="Blender" className='w-13 h-13' />
                </span>

                <span className='p-6 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={mayaLogo} alt="Maya" className='w-11 h-11' />
                </span>

                <span className='p-3 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={illustratorLogo} alt="Illustrator" className='w-17 h-17' />
                </span>

                <span className='p-6 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={reactLogo} alt="react" className='w-11 h-11' />
                </span>

                <span className='p-6 bg-zinc-950 flex items-center rounded-2xl hover:scale-110 transition-transform duration-300'>
                    <img src={nodejsLogo} alt="nodejs" className='w-11 h-11' />
                </span>

            </div>

            {/* ------------------------------------------ */}

            <div>
            
                <div className='flex gap-10 bg-slate-950 bg-opacity-45 mt-10 rounded-lg p-6 px-10 items-center hover:scale-105 transition-transform duration-300'>
                    <img src={Logo} alt="burnitup" className='w-12 h-12 '  />
                    <span className='text-white'>
                        <h2 className='leading-tight text-xl md:text-2xl'>Software Engineer</h2>
                        <p className='text-sm leading-tight font-thin'>
                        June 2026 - Present
                        </p>
                        <ul className='text-sm mt-4'>
                            <li>- Work as Full Stack Developer</li>
                            <li>- IT Manager</li>
                        </ul>

                    </span>
                </div>


                <div className='flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-6 px-10 items-center hover:scale-105 transition-transform duration-300'>
                    <img src={Logo} alt="burnitup" className='w-12 h-12 '  />
                    <span className='text-white'>
                        <h2 className='leading-tight text-xl md:text-2xl'>Creative Technologist</h2>
                        <p className='text-sm leading-tight font-thin'>
                        June 2026 - 2025
                        </p>
                        <ul className='text-sm mt-4'>
                            <li>- Work as Motion Graphic Designer</li>
                            <li>- Graphic Designer</li>
                        </ul>

                    </span>
                </div>


                <div className='flex gap-10 bg-slate-950 bg-opacity-45 mt-4 rounded-lg p-6 px-10 items-center hover:scale-105 transition-transform duration-300'>
                    <img src={Logo} alt="burnitup" className='w-12 h-12 '  />
                    <span className='text-white'>
                        <h2 className='leading-tight text-xl md:text-2xl'>Video Editor</h2>
                        <p className='text-sm leading-tight font-thin'>
                        June 2023 - 2025
                        </p>
                        <ul className='text-sm mt-4'>
                            <li>- Work as Video Editor</li>
                            <li>- Senior Editor</li>
                        </ul>

                    </span>
                </div>
            </div>


        </div>
        
      
    </div>
  )
}

export default Expirence
