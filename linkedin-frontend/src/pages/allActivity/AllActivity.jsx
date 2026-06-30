import React, { useState,useEffect } from 'react'
import Profilecard from '../../components/profileCard/Profilecard'
import Card from '../../components/card/Card'
import AdventerCard from '../../components/AdventerCard/AdventerCard'
import Post from '../../components/post/Post'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import { useParams } from 'react-router-dom'


const AllActivity = () => {
  const {id} = useParams();

    const [owenData,setOwenData] = useState("");
    const [posts,setPosts] = useState([]);
    const [userData,setUserData] = useState(null);

    const fetchAllPost = async () =>{
       await axios.get(`http://localhost:8080/api/post/showAllPost/${id}`).then(res =>{
        console.log(res);
        setPosts(res.data.posts);
        setUserData(res.data.posts[0].user);
       }).catch(err =>{
         console.log(err)
        toast.error(err?.response?.data?.error);
       })

    }

  
   useEffect( () =>{
    fetchAllPost();
    const userData = localStorage.getItem("userInfo");
    setOwenData(userData ? JSON.parse(userData): null);
   },[id]);

  return (
     <div className='px-5 xl:px-50 py-9 flex gap-5 w-full mt-10 bg-gray-100 '>
      {/* left side */}
<div className='w-[21%] sm:block sm:w-[23%] hidden py-5  '>

  <div className='h-fit sticky top-19'>
    <Profilecard data={userData}/>

  </div>
  

</div>

      {/* middle side */}

      <div className='w-full sm:w-[50%] py-5'>
        <div>
          <Card padding={1}>
            <div className='text-xl'>All Activity</div>
            <div className='cursor-pointer w-fit mt-1 p-2 border rounded-4xl bg-green-800  text-white font-semibold'>Posts</div>

            <div className='flex flex-col gap-2 my-2 mt-5' >
            {
              posts.map((item,index) =>{
             return( 
               <div key={index}>
                <Post item={item} userData={userData}/>
              </div> 
             )
              })
            }
               

            </div>

          </Card>
        </div>

      </div>
     
      



      {/* right side */}
      <div className=' w-[26%]  md:block hidden  '>
        

      <div className='my-5 sticky top-19'>
        <AdventerCard />
      
        </div>
      </div>


  
<ToastContainer/>
    </div>
  )
}

export default AllActivity
