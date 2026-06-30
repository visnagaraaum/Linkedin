import React, { useState,useEffect } from 'react'
import Profilecard from '../../components/profileCard/Profilecard'
import Post from '../../components/post/Post'
import Card from '../../components/card/Card'
import AdventerCard from '../../components/AdventerCard/AdventerCard'
import axios from 'axios'
import { useParams } from 'react-router-dom'


const SigleActivity = () => {
    const {id,postId} = useParams();

    const [post,setPost] = useState(null);
    const [userData,setUserData] = useState(null);

    const fetchPost = async () =>{
         await axios.get(`http://localhost:8080/api/post/getPostById/${postId}`).then(res =>{
        console.log(res);

       setPost(res.data.post);
        setUserData(res.data.post.user);
       }).catch(err =>{
         console.log(err)
        toast.error(err?.response?.data?.error);
       })
    }

     useEffect( () =>{
        fetchPost();
        const userData = localStorage.getItem("userInfo");
        // setOwenData(userData ? JSON.parse(userData): null);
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
                    <Card padding={0}>



                        <Post item={post} userData={userData}/>
 




                    </Card>
                </div>

            </div>





            {/* right side */}
            <div className=' w-[26%]  md:block hidden  '>


                <div className='my-5 sticky top-19'>
                    <AdventerCard />

                </div>
            </div>




        </div>
    )
}

export default SigleActivity
