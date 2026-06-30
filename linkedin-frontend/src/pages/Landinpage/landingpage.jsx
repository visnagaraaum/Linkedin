import React from 'react'
import { Link } from 'react-router-dom';
import GoogleLoginAut from '../../components/goglelogin/GoogleLoginAut';


const Landingpage = (props) => {
  return (
    <div className='my-4 py-12.5  md:pl-30 px-5 md:flex justify-between  '>
      <div className='w-full md:w-[40%]'>
        <div className='text-4xl mx-auto text-gray-500'>Welcome To Your Professional Community</div>

        <div className='my-3  flex  mx-auto mt-8  bg-white gap-2 rounded-3xl w-[80%]  text-black text-center justify-center p-2  cursor-pointer'>
          <GoogleLoginAut ChangeLoginvalue={props.ChangeLoginvalue}/>
        </div>
        <Link to={'/login'} className='flex mx-auto mt-5 py-2 px-2 bg-white gap-2 rounded-3xl items-center w-[80%] justify-center p-2  text-black hover:bg-gray-100 border-2 cursor-pointer '>Sign in with email</Link>

        <div className='mx-auto mb-4 text-lg  w-100 mt-6'>By cliking continue join or,sign in,you agree to <span className='text-blue-800 cursor-pointer hover:underline'>Linkedin's User Agreament</span>,<span className='text-blue-800 cursor-pointer hover:underline'>Privacy Policy</span>, and <span className='text-blue-800 cursor-pointer hover:underline'> Colie Policy</span></div>

      <div className='mx-auto text-left mb-4 text-2xl w-100 mt-4 '>New to LinkedIn ?<Link to={"/signup"} className='text-blue-800 cursor-pointer hover:underline'> Join now</Link></div>
      </div>
      <div className='md:w-[50%]  mr-15 h-120'>
        <img alt='image' className='w-full h-full' src={"https://media.istockphoto.com/id/1254937223/vector/man-working-at-the-office.jpg?s=612x612&w=0&k=20&c=F_PLxP7UJ8cWvUcR2CPV97LmgZQHx5Cic8N1o7tCTSI="}>
        </img>
      </div>
        
      
    </div>
    

    
  )
}

export default Landingpage;
