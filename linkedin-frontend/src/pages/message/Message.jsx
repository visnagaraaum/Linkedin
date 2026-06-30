import React, { useState,useEffect,useRef } from 'react'
import Card from '../../components/card/Card'
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import SepareteConver from '../../components/separeteConver/SepareteConver.jsx';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import PhotoIcon from '@mui/icons-material/Photo';
import AdventerCard from '../../components/AdventerCard/AdventerCard.jsx';
import axios from 'axios';
import socket from '../../../soket.js';

const Message = () => {
     
    const [converSation,setConverSation] = useState([]);
    const [owenData,setOwenData] = useState();


    const [activeConvId,setActiveConvId] = useState(null);
    const [selectConDetails,setSelectConDetails] = useState(null);

    const [message,setMessage] = useState([]);
    const [loading ,setLoading] = useState(false);
    const [messageText ,setMessageText] = useState();

    const handleSelectCon =(id,userData) =>{
        setActiveConvId(id);
        socket.emit("jionConversation",id);
        setSelectConDetails(userData);

    }

    const ref  = useRef();

    useEffect(()=>{
        ref?.current?.scrollIntoView({behaviour :"smotoh"});
    },[message]);



    useEffect(() =>{
        
        const userData = localStorage.getItem("userInfo");
        setOwenData(userData ? JSON.parse(userData): null);
        featchConverSation();
    },[])

    useEffect(()=>{
       if(activeConvId){
         featchMessageDetails();
       }
    },[activeConvId]);

    useEffect(()=>{
        socket.on("reciveMessage",(responce) =>{
            // console.log(responce);
            setMessage([...message,responce]);
        })

    },[message])

    const featchMessageDetails =() =>{
        axios.get(`http://localhost:8080/api/message/${activeConvId}`,{withCredentials:true}).then(res =>{
            console.log(res);
            setMessage(res.data.messages);
        }).catch(err =>{
            console.log(err);
            alert("somthing weant wroang");
        })
    }

    const featchConverSation =() =>{
        axios.get('http://localhost:8080/api/conversation/get-allConversation',{withCredentials:true}).then(res =>{
            setConverSation(res.data.conversations);
            setActiveConvId(res.data?.conversations[0]?._id);
             socket.emit("jionConversation",res.data?.conversations[0]?._id);
            let owenId = owenData?._id;
            let arr =res.data?.conversations[0]?.members?.filter((it) =>it._id !==owenId);
            setSelectConDetails(arr[0]);
        }).catch(err =>{
            console.log(err);
            alert("Somthing wean Wroang");
        });
    }
    const [imageUrl,setImageUrl] = useState(null);

     const handleInputImage  = async (e) =>{
        setLoading(true);
        const files = e.target.files;
        const data = new FormData();
        data.append('file',files[0])
        data.append('upload_preset','linkdinClone');
        try{

            const responce = await axios.post("https://api.cloudinary.com/v1_1/doqx7cumz/image/upload",data)
            const imageUrl = responce.data.url;
            console.log(responce);
            setImageUrl(imageUrl);

        }catch(err){
            console.log(err);
        }finally{
            setLoading(false);
        }

    }

    const handleSendMessagae = async () =>{
        axios.post('http://localhost:8080/api/message/',{conversation:activeConvId,message:messageText,picture:imageUrl},{withCredentials:true}).then(res =>{
            console.log(res);
            socket.emit("sendMessage",activeConvId,res.data);
            setMessageText("");
       }).catch(err =>{
            console.log(err);
            alert("somthing weant wroang");
        })
    }
  return (
    <div className='px-5 xl:px-50 py-9 flex gap-5 w-full mt-5 bg-gray-100'>
      <div className='w-full justify-between flex pt-5'>

        {/* left side */}

            <div className='w-full md:w-[70%]'>
                <Card padding={0}>
                    <div className='border-b border-gray-300 px-5 py-2 font-semibold text-lg mx-1'>
                        Messageing
                    </div>
                    <div className='border-b border-gray-300 px-5 py-2 mx-1 '>
                        <div className='py-1 px-3 cursor-pointer bg-green-800 hover:bg-green-900  font-semibold flex gap-2 w-fit rounded-2xl text-white'>
                            Focused <ArrowDropDownIcon/>
                        </div>

                    </div>

                    {/* div for chat */}

                    <div className='w-full md:flex'>
                        <div className='h-147.5 overflow-auto w-full md:w-[40%] border-r border-gray-400'>
                            {/* for each chat */}

                        {
                            converSation.map((item,index) =>{
                                return(
                                <SepareteConver handleSelectCon={handleSelectCon} item={item} key={index} owenData={owenData} activeConvId={activeConvId}/>
                                )
                            })
                        }
                          
                          
                        </div>
                            
                            <div className='w-full  md:w-[60%] border-gray-400'>
                                <div className='border-gray-300 px-4 py-2 border-b-2 flex justify-between items-center'>
                                    <div>
                                        <p className='text-sm font-semibold'>{selectConDetails?.f_name}</p>
                                        <p className='text-sm text-gray-400'>{selectConDetails?.headline}</p>
                                    </div>
                                    <div className='cursor-pointer'><MoreHorizIcon/></div>

                                </div>

                                <div className='h-90 w-full overflow-auto border-b border-gray-300 '>
                                    <div className='w-full border-b border-gray-300 gap-3 p-4'>
                                        <img className='rounded-full size-18' src={selectConDetails?.profile_pic}></img>
                                            <div className='my-2'>
                                                <div className='text-md'>{selectConDetails?.f_name}</div>
                                                <div className='text-sm text-gray-500'>{selectConDetails?.headline}</div>
                                            </div>
                                    </div>

                                    <div className='w-full'>

                                        {/* for each massage*/}

                                       {
                                        message.map((item ,index) =>{
                                            return(
                                                 <div ref={ref} key={index} className='flex w-full cursor-pointer border-gray-300 gap-3 p-4'>
                                            <div className="shrink-0">
                                                <img className='rounded-full size-10' src={item?.sender?.profile_pic}/>
                                                
                                            </div>
                                            <div className='mb-2 w-full'>

                                                <div className='text-md'>{item?.sender?.f_name}</div>
                                                <div className='text-sm mt-6 hover:bg-gray-200'>{item?.message}</div>

                                                {
                                                    item?.picture &&
                                                     <div className='my-2'><img className='w-60 h-45 rounded-md' src={item?.picture}/></div>
                                                }

                                            </div>
                                               
                                        </div>
                                            )
                                        })
                                       }


                                       
                                      

                                        
                                                

                                    </div>


                                </div>

                                 {/* space for typing massage */}

                                   <div className='p-2 w-full '>
                                            <textarea  onChange={(e) =>setMessageText(e.target.value)} rows={4} className='bg-gray-200 outline-0 rounded-xl text-md w-full p-3 ' placeholder='write a massage'/>

                                        </div>
                                    <div className='p-3 flex justify-between'>
                                        <label htmlFor='messageImage' className='cursor-pointer'><PhotoIcon/></label>
                                        <input id='messageImage' className='hidden' type='file' onChange={handleInputImage}></input>
                                        {!loading  &&<div className='px-3 py-1 cursor-pointer rounded-2xl border bg-blue-950 text-white ' onClick={handleSendMessagae}>
                                        Send
                                    </div>}
                                    </div>


                          
                            </div>


                    </div>
                </Card>

            </div>


            {/* right side */}

            <div className='hidden md:flex md:w-[25%]'>
            <div className='sticky top-19'>
                <AdventerCard/> 

            </div>
        </div>

      </div>
    </div>
  )
}

export default Message