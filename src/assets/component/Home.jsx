import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faChevronDown } from '@fortawesome/free-solid-svg-icons';


const Home = () => {
  return (
    <div className='text-white'>
        <nav className='flex item-center justify-center  gap-10 text-white font-large text-lg list-none mt-8'>
            <li className='hover:text-blue-400 transition cursor-pointer text-2xl' >Home</li>
            <li className='hover:text-blue-400 transition cursor-pointer text-2xl' >Education</li>
            <li className='hover:text-blue-400 transition cursor-pointer text-2xl' >Skills</li>
            <li className='hover:text-blue-400 transition cursor-pointer text-2xl'>About</li>
        </nav>
        <h1 className=' flex item-center justify-center text-3xl font-medium mt-8'>Software/IT engineer</h1>
        <p className='flex item-center justify-center text-xl font-medium m-30 mt-2 text-gray-400'>Frontend react developer passionate
           about creating beautiful and funtional web experience(e-bussiness)  and project manager at the future.</p> 
        <div className='flex item-center justify-center gap-10'>
            <button className='border-2 p-2 bg-blue-400 border-blue-400 text-blue-950'>View my work</button>
            <button className='border-2 p-2 border-blue-700 text-blue-700'>Get In Touch</button>
       </div>
        <div className="flex items-center justify-center mt-8">
      <FontAwesomeIcon icon={faChevronDown} className="w-6 h-6 text-blue-500" />
    </div> 
    </div>
  )
}

export default Home