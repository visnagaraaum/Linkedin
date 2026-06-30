import React from 'react'

const Footer = () => {
  return (
    <div className='w-full bg-gray-200 flex justify-center  '>
        <div className='md:p-3 w-full flex flex-col items-center py-4'>
            <div className='flex gap-0 items-center cursor-pointer mt-2 '>
                <h3 className='text-blue-800 font-bold text-xl'>
                    Linked
                </h3>
            <img src={'https://img.freepik.com/premium-vector/square-linkedin-logo-isolated-white-background_469489-892.jpg?semt=ais_hybrid&w=740&q=80'}  alt='linkdin_logo' className='size-8 '></img>


            </div>
            <div className='text-sm mt-2'>@Copyright 2026</div>
        </div>
       
      
    </div>
  )
}

export default Footer
