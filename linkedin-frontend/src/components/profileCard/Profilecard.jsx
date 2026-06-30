import React from 'react'
import Card from '../card/Card'
import { Link } from 'react-router-dom'

const Profilecard = (props) => {
  return (
  <Card padding={0}>
  <Link to={`/profile/${props?.data?._id}`} className='relative h-25 '>
    <div className='relattive w-full h-24 rounded-md'>
<img src={props?.data?.cover_pic} className='rounded-t-md h-full w-full'></img>

    </div>
   
     <div className='absolute top-14 left-6 z-10'>
<img className=" size-13 rounded-full border-2 border-white cursor-pointer" src={props?.data?.profile_pic
}></img>
 </div>
   

  </Link>
  <div className='p-5'>
    <div className='text-xl'>{props?.data?.f_name}</div>
    <div className='text-sm my-1'>@{props?.data?.headline}</div>
    <div className='text-sm my-1'>{props?.data?.curr_location}</div>
    <div className='text-sm my-1'>{props?.data?.curr_company}</div>
  </div>
  </Card>
  )
}

export default Profilecard
