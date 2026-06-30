import React from 'react'
import './loader.css'

const Loader = () => {
  return (
   <div className='fixed top-0 left-0 w-full z-100 h-full bg-white flex justify-center items-center'>
     <div class="loader">
      <span></span>
      <span></span>
      <span></span>
      <span></span>
      <span></span>
    </div>
    </div>
  )
}

export default Loader
