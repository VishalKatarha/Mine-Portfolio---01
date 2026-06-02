import React from 'react'

const ProjectCard = ({title,main,img}) => {
  return (
    <div className='p-4 md:p-6 flex flex-col w-80 bg-[#0c0e19] shadow-xl shadow-slate-900 rounded-2xl hover:scale-105 transition-transform duration-300'>
        <img className='rounded-xl' src={img} alt="" />
        <h3 className='mt-4 text-xl md:text-2xl leading-normal'>
            {title}
        </h3>
        <p className='text-sm md:text-md leading-tight py-2'>{main}</p>

        <div className='p-2 md:p-1 flex gap-2 md:gap-4 justify-center'>
            <button onClick={() =>
             window.open( "https://www.instagram.com/burnitupp_","_blank")
              } className='md:mt-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697] hover:text-yellow-300 cursor-pointer '>Demo    
            </button>

            <button onClick={() =>
            window.open(
              "https://drive.google.com/drive/folders/1yejW5hlL7A_AdLr7s4Z416LqmvQb7r9W?usp=sharing",
              "_blank"
            )
              } className='md:mt-10 text-white py-2 px-3 text-sm md:text-lg md:py-2 md:px-4 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697] hover:text-yellow-300 cursor-pointer '>View More   
            </button>
        </div>
      
    </div>
  )
}

export default ProjectCard
