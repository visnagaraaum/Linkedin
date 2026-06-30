import React, { useState,useEffect } from 'react'
import './navbar.css'
import HomeIcon from '@mui/icons-material/Home';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';
import MessageIcon from '@mui/icons-material/Message';
import WorkIcon from '@mui/icons-material/Work';
import NotificationsIcon from '@mui/icons-material/Notifications';
import { useLocation ,Link} from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';



const Navbar2 = () => {
  const [userData,setUserData] = useState("");

  const location =useLocation();


  const [searchTerm,setSearchTerm] = useState("");
  const [debouncedTerm,setDebouncedTerm] = useState("");
  const [searchInput,setSearchInput] = useState([]);
  const [activeNotification ,setActiveNotification] = useState(0);

  useEffect(() =>{
    const handler = setTimeout(()=>{
        setDebouncedTerm(searchTerm);
    },1000);

    return () =>{
      clearTimeout(handler);
    }

  },[searchTerm]);

  useEffect (() =>{
    if(debouncedTerm){
      searchAPIcall();
    }

  },[debouncedTerm]);


  const searchAPIcall = async () =>{
    await axios.get(`http://localhost:8080/api/auth/finduser/?query=${debouncedTerm}`,{withCredentials:true}).then(res =>{
      console.log(res);
      setSearchInput(res.data.users);
    }).catch(err =>{
      console.log(err)
      toast.error(err?.response?.data?.error);
    })

  }

  const featchActiveNotification = async () =>{
    await axios.get("http://localhost:8080/api/notification/activeNotification" ,{withCredentials:true}).then(res =>{
      setActiveNotification(res.data.count);
    }).catch(err =>{
      console.log(err);
      alert("somthing weant wrong");
    })
  }


  
   useEffect( () =>{
    const userData = localStorage.getItem("userInfo");
    setUserData(userData ? JSON.parse(userData): null);

    featchActiveNotification();
   },[]);
   
 


  return (
    <div className='bg-white h-15 flex justify-between py-1 px-5 xl:px-50 fixed top-0 w-full z-1000 '>
        <div className='flex gap-2 items-center mt-2 mb-2'>

          <Link to={'/feed'} className='cursor-pointer' >
            <img src={'https://img.freepik.com/premium-vector/square-linkedin-logo-isolated-white-background_469489-892.jpg?semt=ais_hybrid&w=740&q=80'}  alt='linkdin_logo' className='size-10 '></img>

          </Link>
          <div className='relative '>
            <input onChange={(e) =>{ setSearchTerm(e.target.value)}} className='searchInput w-70 bg-gray-100 rounded-sm h-10 px-4  transition-transform duration-500 focus:w-90'  placeholder='Search'></input>
           {
            searchInput.length>0 && debouncedTerm.length !== 0 &&  <div className='absolute w-90 left-0 bg-gray-200'>
             {
               searchInput.map((item,index) =>{
                return(
                   <Link to={`/profile/${item?._id}`} key={index} className='flex gap-2 items-center mt-2 mb-2  cursor-pointer' onClick={() =>{setSearchTerm("")}}>
                    <div > <img className=" size-8 rounded-full" src={item?.profile_pic}></img></div>
               <div className='p-2'>{item?.f_name}</div> 
              </Link>
                )
               })
             }
            </div>
           }
          </div>
          
        </div>


        <div className='hidden gap-10 md:flex mt-2 mb-2'>

           <Link to={"/feed"} className='flex flex-col items-center  cursor-pointer'>
            <HomeIcon sx={{color:location.pathname==='/feed' ? "black" :"gray"}}/>
            <div className={`'text-gray-500 text-sm ${location.pathname==='/feed' ? "border-b-3" : ""}`}>Home</div>
           </Link>

              <Link to={"/myNetwork"} className='flex flex-col items-center  cursor-pointer'>
            <PeopleAltIcon sx={{color:location.pathname==='/myNetwork' ? "black" :"gray"}}/>
            <div className={`text-gray-500 text-sm ${location.pathname==='/myNetwork' ? "border-b-3" : ""}` }>My network</div>
           </Link>

          <Link to={'/resume'} className='flex flex-col items-center  cursor-pointer'>
            <WorkIcon sx={{color:location.pathname==='/resume' ? "black" :"gray"}}/>
            <div className={`text-gray-500 text-sm ${location.pathname==='/resume' ? "border-b-3" : ""}`}>Resume</div>
           </Link>

          <Link to={'/message'} className='flex flex-col items-center  cursor-pointer'>
            <MessageIcon sx={{color:location.pathname==='/message' ? "black" :"gray"}}/>
            <div className={`text-gray-500 text-sm ${location.pathname==='/message' ? "border-b-3" : ""}`}>Message</div>
           </Link>

          <Link to={'/notification'} className='flex flex-col items-center  cursor-pointer'>
           <div> <NotificationsIcon sx={{color:location.pathname==='/notification' ? "black" :"gray"}}/>{ activeNotification>0 && <span className='p-1 rounded-full text-sm bg-red-700 text-white'>{activeNotification}</span>}</div>
            <div className={`text-gray-500 text-sm ${location.pathname==='/notification' ? "border-b-3" : ""}`}>Notification</div>
           </Link>

           <Link to={`/profile/${userData?._id}`} className='flex flex-col items-center  cursor-pointer'>
 <div ><img className=" size-8 rounded-full" src={userData?.profile_pic}></img></div>
            <div className='text-gray-500 text-sm'>Me</div>
           </Link>
            
           
         

        </div>
      <ToastContainer/>
    </div>
  )
}

export default Navbar2
