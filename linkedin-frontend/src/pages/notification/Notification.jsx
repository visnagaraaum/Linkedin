import React, { useState ,useEffect} from 'react'
import AdventerCard from '../../components/AdventerCard/AdventerCard'
import Profilecard from '../../components/profileCard/Profilecard'
import Card from '../../components/card/Card'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Notification = () => {
  const navigate = useNavigate();
    const [owenData,setOwenData] = useState("");
    const [notification,setNotification] = useState([]);


    const featchNotification = async () =>{
      await axios.get('http://localhost:8080/api/notification/',{withCredentials:true}).then(res =>{
        setNotification(res.data.notifiactions);
        
      }).catch(err =>{
          console.log(err)
          alert("somthing weant wroand"); 
      }) 
    }

    const handleManageClick = async (item) =>{
      axios.put('http://localhost:8080/api/notification/isread',{notificationId:item._id},{withCredentials:true}).then(res =>{
        if(item?.type ==='friendRequest'){
           navigate("/myNetwork");
        }else{
          navigate(`/profile/${owenData?._id}/allActivity/${item?.postId}`);
        }
      }).catch(err =>{
        console.log(err)
        alert("somthing weant wroand"); 
      })
      
    }
  
   useEffect( () =>{
    const userData = localStorage.getItem("userInfo");
    setOwenData(userData ? JSON.parse(userData): null);

    featchNotification();
   },[])

  return (
     <div className='px-5 xl:px-50 py-9 flex gap-5 w-full mt-10 bg-gray-100 '>
            {/* left side */}
            <div className='w-[21%] sm:block sm:w-[23%] hidden py-5  '>

                <div className='h-fit sticky top-19'>
                    <Profilecard data={owenData}/>

                </div>


            </div>

            {/* middle side */}

            <div className='w-full  py-5 sm:w-[50%] '>
              <div>
                <Card padding={0}>

                  <div className='w-full'>

                        {/* for each notification */}
                    {
                      notification.map((item,index) =>{
                        return(
                           <div className={`items-center border-b cursor-pointer flex gap-4 border-gray-300 p-5 ${item?.isread ? 'bg-gray-100' :'bg-blue-100'}`} key={index} onClick={() => handleManageClick(item)}>
                             <img className='rounded-full size-13 cursor-pointer' src={item?.sender?.profile_pic}></img> 
                        <div >{item?.contant}</div>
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




        </div>
  )
}

export default Notification
