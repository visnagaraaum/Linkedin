import React from 'react'
import { Link } from 'react-router-dom'

const Navbar1 = () => {
 
  return (
    <span className='w-full bg-gray-100 md-px-[100px] px-5 flex justify-between py-4 box-border '> 
    <div className='flex justify-between '>
        <Link to={'/'}className='flex gap-1  items-center cursor-pointer'>
            <h3 className='text-blue-800 font-bold text-3xl ml-3 '> Linked</h3>
            <img src={'https://img.freepik.com/premium-vector/square-linkedin-logo-isolated-white-background_469489-892.jpg?semt=ais_hybrid&w=740&q=80'}  alt='linkdin_logo' className='size-10 '></img>

        </Link>

    </div>
        


    <div className='flex   box-border md:gap-4 gap-2  justify-center items-center '>
            <Link to={'/signup'} className='md:px-4 md:py-4 box-border  text-black rounded-3xl text-xl hover:bg-gray-200 cursor-pointer mr-5 '>Join now</Link>
            <Link to={'/login'}className='px-2 py-2  box-border border-1 text-blue-800 rounded-3xl text-xl hover:bg-blue-100 cursor-pointer mr-5'>Sign in</Link>
            
        </div>
    </span>
  )
}

export default Navbar1




