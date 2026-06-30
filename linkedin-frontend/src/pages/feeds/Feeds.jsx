
import React, { useState,useEffect } from 'react'
import Profilecard from '../../components/profileCard/Profilecard'
import Card from '../../components/card/Card'
import VideocamIcon from '@mui/icons-material/Videocam';
import InsertPhotoIcon from '@mui/icons-material/InsertPhoto';
import ArticleIcon from '@mui/icons-material/Article';
import AdventerCard from '../../components/AdventerCard/AdventerCard';
import Post from '../../components/post/Post';
import Model from '../../components/model/Model';
import Postcard from '../../components/postcard/Postcard';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios'


const Feeds = () => {
  const [userData,setUserData] =useState("");
  const [postData ,setPostData] = useState([]);

  const fetchData = async () =>{
   try{
     const [selfData,postData] = await Promise.all([
      await axios.get('http://localhost:8080/api/auth/self' ,{ withCredentials: true }),
      await axios.get('http://localhost:8080/api/post/giveAllPost')
    ])
    
    setUserData(selfData.data.user);
    localStorage.setItem('userInfo',JSON.stringify(selfData.data.user))

    setPostData(postData.data.posts);


   }catch(err){
    console.log(err)
    toast.error(err?.response?.data?.error)
    
   }
    

  }


  useEffect(() =>{
    fetchData();
  },[])

  const [addpost ,setAddpost] =useState(false);
  const showpostcard = () =>{
    setAddpost(true);
  }
  const closePostCard = () => {
    setAddpost(prev => !prev);
  }
  return (
    <div className='px-5 xl:px-50 py-9 flex gap-5 w-full mt-5 bg-gray-100'>
      {/* left side */}
<div className='w-[21%] sm:block sm:w-[23%] hidden py-5  '>

  <div className='h-fit'>
    <Profilecard data={userData}/>

  </div>
  <div className='w-full my-5  '> 
    <Card padding={1}>
      <div className='flex justify-between w-full'>
        <div>Profile Viewers</div>
        <div className='text-blue-900'>23</div>
      </div>
      <div className='flex justify-between w-full'>
        <div>Post Imperation</div>
        <div className='text-blue-900'>30</div>
      </div>
    </Card>
  </div>

</div>

      {/* middle side */}
      <div className='w-full py-5 sm:w-[50%]'>
        <div >
          <Card padding={1}>
            <div className='flex gap-2 items-center'>
              <img className=" size-13 rounded-4xl border-2 border-white cursor-pointer" src={userData?.profile_pic}></img>
              <div onClick={()=>showpostcard() } className='w-full rounded-3xl border p-3 cursor-pointer hover:bg-gray-100'>Start a Post</div>
              </div>
              <div className='flex w-full mt-3'>
               
                <div onClick={()=>showpostcard() } className='flex gap-2 p-2 hover:bg-gray-100 w-[33%] rounded-lg justify-center cursor-pointer'><VideocamIcon sx={{color:'green'}}/>Video</div>
                <div  onClick={()=>showpostcard() } className='flex gap-2 p-2 hover:bg-gray-100 w-[33%] rounded-lg justify-center cursor-pointer'><InsertPhotoIcon sx={{color:'blue'}}/>Photo</div>
                <div onClick={()=>showpostcard() } className='flex gap-2 p-2 hover:bg-gray-100 w-[33%] rounded-lg justify-center cursor-pointer'><ArticleIcon sx={{color:'orange'}}/>Articale</div>
              </div>
          </Card>
        </div>

        <div  className='border my-5 border-gray-500 w-full'/>

        <div className='flex flex-col gap-5 w-full'>
          
   {
    postData.map((item,index) =>{
      return <Post item={item} key={index} userData={userData}/>
    })
   }

       

        </div>

      </div>



      {/* right side */}
      <div className=' w-[26%] py-5 md:block hidden  '>
        <div>
          <Card padding={1}>
            <div className='text-xl'>Linkedin News</div>
            <div className='text-gray-600'>Top stories</div>
            <div className='py-1'>
              <div className='text-md'>Buffett to Remain Brakshire  chair</div>
              <div  className='text-xs text-gray-400'>2h ago</div>
            </div>
             <div className='py-1'>
              <div className='text-md'>Forigin investements surge again </div>
              <div  className='text-xs text-gray-400'>3h ago</div>
            </div>
          </Card>
        </div>

      <div className='my-5 sticky top-19'>
        <AdventerCard/>
      
        </div>
      </div>


      {addpost &&   <Model close={closePostCard} title={"To Add post"}>
          <Postcard  userData={userData}/>
        </Model>
}

<ToastContainer/>

    </div>
  )
}

export default Feeds