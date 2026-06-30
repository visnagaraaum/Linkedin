import React, { useState,useEffect } from 'react'
import AdventerCard from '../../components/AdventerCard/AdventerCard'
import Card from '../../components/card/Card'
import EditIcon from '@mui/icons-material/Edit';
import Post from '../../components/post/Post';
import AddIcon from '@mui/icons-material/Add';
import Model from '../../components/model/Model';
import ImageModel from '../../components/ImageModel/ImageModel';
import InfoModel from '../../components/infoModel/InfoModel';
import AboutModel from '../../components/aboutModel/AboutModel';
import ExprienceModel from '../../components/exprienceModel/ExprienceModel';
import MessageModel from '../../components/messageModel/MessageModel';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { Link, useParams } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';

const Profile = () => {
    const {id,postId} =useParams();
    
    const [imageSetModel, setImageSetModel] = useState(false);
    const [circulerImage, setCirculerImage] = useState(true);


    const [infoModel, setInfoModel] = useState(false);
    const [aboutModel, setAboutModel] = useState(false);
    const [exprienceModel, setExprienceModel] = useState(false);
    const [messageModel, setMessageModel] = useState(false);

    const [upadeteExp,setUpadeteExp] = useState({clicked:"",id:"",datas:{}})

    const handleUpadeteExp = (id,data) => {
        setUpadeteExp({...upadeteExp,
            clicked:true,id:id,datas:data
        })
        setExprienceModel(prev => !prev);

    }


    const handelImageModel = () => {
        setImageSetModel(prev => !prev);
    }
    const handelInfoModel = () => {
        setInfoModel(prev => !prev);
    }
    const hadelAboutModel = () => {
        setAboutModel(prev => !prev)
    }
    const hadelMessageModl = () => {
        setMessageModel(prev => !prev)
    }

    const hadelExprinceModel = () => {
        if(exprienceModel){
            setUpadeteExp({clicked:"",id:"",datas:{}});
        }
        setExprienceModel(prev => !prev);
    }
    const ImageModelOpen = () => {
        setImageSetModel(true);
        setCirculerImage(false);

    }

    const InfoModelOpen = () => {
        setInfoModel(true);

    }

    const AboutModelOpen = () => {
        setAboutModel(true);
    }

    const ExprienceModelOpen = () => {
        setExprienceModel(true);
    }
    const MessageModelOpen =() =>{
        setMessageModel(true);
    }

    const CirculerImageModelOpen = () => {
        setImageSetModel(true);
        setCirculerImage(true);

    }
    const [userData, setUserData] = useState();
    const [postData,setPostData] = useState([]);
    const [selfData,setSelfData] = useState();

    const fetchData = async () =>{
       try{
         const [userData,postData,selfData] = await Promise.all([
            await axios.get(`http://localhost:8080/api/auth/user/${id}`,),
             await axios.get(`http://localhost:8080/api/post/TopFivePost/${id}`),
             await axios.get('http://localhost:8080/api/auth/self' ,{ withCredentials: true })
        ])
        setUserData(userData?.data?.user);
        setPostData(postData?.data.posts);
        setSelfData(selfData?.data.user);

        localStorage.setItem('userInfo',JSON.stringify(selfData.data.user))

        
        
    
    
       }catch(err){
        console.log(err)
        toast.error(err?.response?.data?.error)
        
       }
        
    
      }
    
    
      useEffect(() =>{
        fetchData();
      },[id])


      const handleEditFunc = async (data) =>{

        await axios.put('http://localhost:8080/api/auth/update' ,{user:data} ,{withCredentials:true}).then(res =>{
            window.location.reload();

        }).catch(err =>{
            console.log(err)
            alert("somthing weant wroand"); 
        })

      }

      const amIfreiend = () =>{
        let arr =userData?.friends?.filter((item) => {return item===selfData?._id})
         return arr?.length;
      }

      const isInpaddingList =() =>{
        let arr =userData?.pading_friends?.filter((item) =>{ return item ===selfData?._id})
         return arr?.length;
      }

      const UserInPaddingList =() =>{
        let arr =selfData?.pading_friends?.filter((item) =>{ return item ===userData?._id})
         return arr?.length;
      }


      const checkFreindStatus =() =>{
        if(amIfreiend()){
            return "Disconnect";
        }else if(UserInPaddingList()){
            return "Aprove Request"
        }else if(isInpaddingList()){
            return "Request Sent"
        }else{
            return "Connect"
        }
      }

      const handleReqandDisconnecct = async () =>{
        if(checkFreindStatus()==="Request Sent") return;

        if(checkFreindStatus()==="Connect"){
             await axios.post('http://localhost:8080/api/auth/sendinFrdReq' ,{reciever:userData?._id} ,{withCredentials:true}).then(res =>{
               toast.success(res.data.message); 
                setTimeout(()=>{
                    window.location.reload();
                },2000)
        }).catch(err =>{
            console.log(err)
           toast.error(err?.response?.data?.error);
            
        })
    }else if(checkFreindStatus()==="Aprove Request"){
           await axios.post('http://localhost:8080/api/auth/aceptrequest' ,{frendId:userData?._id} ,{withCredentials:true}).then(res =>{
               toast.success(res.data.message); 
             setTimeout(()=>{
                    window.location.reload();
                },2000)

        }).catch(err =>{
            console.log(err)
           toast.error(err?.response?.data?.error);
            
        })
    }else{
        await axios.delete(`http://localhost:8080/api/auth/removeFreindtoList/${userData?._id}`,{withCredentials:true}).then((res) =>{
             toast.success(res.data.message); 
             
             setTimeout(()=>{
                    window.location.reload();
                },2000)

        }).catch((err) =>{
              console.log(err)
              console.log(userData?._id);
            toast.error(err?.response?.data?.error);
        });

    }

    


      }

      const handleLogout = async () =>{
        await axios.get(`http://localhost:8080/api/auth/logout`,{withCredentials:true}).then(res =>{
            localStorage.clear();
            window.location.reload();
        }).catch(err =>{
              console.log(err)
           toast.error(err?.response?.data?.error);
        })

      }

        const copyToClipBoard = async () =>{
              try{
                  let string =`http://localhost:5174/profile/${userData?._id}`;
                  await navigator.clipboard.writeText(string);
                  toast.success("copied to clipbord!");
              }catch (err) {
                  console.error("failed to copy",err);
              }
      
          };




    return (
        <div className='px-5 xl:px-50 py-9 flex flex-col gap-5 pt-12 w-full mt-5 bg-gray-100'>
            <div className='flex justify-between'>

                {/* left side main section */}

                <div className='w-full md:w-[70%]'>
                    <div className='mt-10'>
                        <Card padding={0}>
                            <div className='w-full h-fit'>
                                <div className='relative w-full h-50'>
                                   {
                                    userData?._id===selfData?._id &&   <div className='absolute cursor-pointer top-3 right-3 z-20 w-8.75 flex justify-center items-center h-8.75 rounded-full p-3 bg-white ' onClick={ImageModelOpen}><EditIcon /></div>

                                   }
                                   
                                    <img className='rounded-tr-lg rounded-tl-lg w-full h-50' src={userData?.cover_pic}></img>
                                    <div onClick={CirculerImageModelOpen} className='absolute object-cover top-24 left-6 z-10'><img className='rounded-full border-2 border-white cursor-pointer size-35' src={userData?.profile_pic} /></div>

                                </div>

                                <div className='mt-10 relative px-8 py-2'>
                                     {
                                    userData?._id===selfData?._id &&   <div onClick={InfoModelOpen} className='absolute cursor-pointer top-3 right-3 z-20 w-8.75 flex justify-center items-center h-8.75 rounded-full p-3 bg-white '><EditIcon /></div>

                                     }
                                    <div className='w-full'>

                                        <div className='text-2xl font-semibold'>{userData?.f_name}</div>
                                        <div className='text-gray-700'>{userData?.headline}</div>
                                        <div className='text-sm text-gray-500'>{userData?. curr_company}</div>
                                        <div className='text-sm text-gray-500'>{userData?.curr_location}</div>
                                        <div className='text-md  text-blue-800 w-fit cursor-pointer hover:underline'>{userData?.friends.length} connection</div>

                                        <div className='md:flex w-full justify-between'>
                                            <div className='my-5 flex gap-5'>
                                                <div className='cursor-pointer p-2 border rounded-lg bg-blue-800 text-white font-semibold'>Open to</div>
                                                <div className='cursor-pointer p-2 border rounded-lg bg-blue-800 text-white font-semibold' onClick={copyToClipBoard}>Share</div>
                                                {
                                                      
                                    userData?._id===selfData?._id && <div onClick={handleLogout} className='cursor-pointer p-2 border rounded-lg bg-blue-800 text-white font-semibold'>Logout</div>
                                                }

                                            </div>
                                            <div className='my-5 flex gap-5'>

                                                {
                                                    amIfreiend() ? <div className='cursor-pointer p-2 border rounded-lg bg-blue-800 text-white font-semibold' onClick={MessageModelOpen}>Message</div> :null
                                                }
                                                {
                                                    userData?._id===selfData?._id ? null : <div onClick={handleReqandDisconnecct} className='cursor-pointer p-2 border rounded-lg bg-blue-800 text-white font-semibold'>{checkFreindStatus()}</div>
                                                }


                                            </div>


                                        </div>

                                    </div>

                                </div>



                            </div>


                        </Card>
                    </div>

                    <div className='my-5'>
                        <Card padding={1}>
                            <div className='flex justify-between items-center'>
                                <div className='text-xl font-semibold'>About</div>
                                      {
                                    userData?._id===selfData?._id && <div className='cursor-pointer' onClick={AboutModelOpen}><EditIcon /></div>
                                      }
                            </div>
                            <div className='mt-2 text-gray-700 text-md w-[80%]'>{userData?.about}</div>
                        </Card>

                    </div>

                    <div className='my-5'>
                        <Card padding={1}>
                            <div className='flex justify-between items-center'>
                                <div className='text-xl font-semibold'>Skills</div>
                            </div>
                            <div className='md:flex flex-wrap w-full justify-between'>
                                <div className='my-5 flex gap-5'>
                              
                                   {
                                    userData?.skills.map((item,index) =>{
                                        return  <div key={index} className='cursor-pointer p-2 border rounded-lg bg-blue-800 text-white font-semibold'>{item}</div>
                                    })
                                  
                                }


                                </div>
                            </div>
                        </Card>

                    </div>

                    <div className='my-5'>
                        <Card padding={1}>
                            <div className='flex justify-between items-center'>
                                <div className='text-xl font-semibold'>Activities</div>
                            </div>
                            <div className='cursor-pointer px-3 py-1 w-fit border rounded-4xl bg-green-800 text-white font-semibold'>Post</div>


                            {/* parent div in scrrol post */}
                            <div className='overflow-x-auto my-2 flex gap-1 overflow-y-hidden w-full'>

                              {
                              postData?.map((item,index) =>{

                                return (
                                <Link key={index} to={`/profile/${id}/allActivity/${item._id}`} className='cursor-pointer shrink-0 w-87.5 h-140'>
                                 <Post profile={1} userData={userData} item={item}/>
                               </Link>
                                )
                              })
                                
                              }

                            </div>

                            {
                               postData.length>5    && <div className='flex justify-center w-full items-center'>
                                <Link to={`/profile/${id}/allActivity`} className='p-2 rounded-xl cursor-pointer hover:bg-gray-300'>Show all post<ArrowRightAltIcon/>

                                </Link>
                            </div>
                            }
                        </Card>
                    </div>

                    <div className='my-5'>
                        <Card padding={1}>
                            <div className='flex justify-between items-center'>
                                <div className='text-xl font-semibold'>Exprience</div>
                                {
                                      
                                    userData?._id===selfData?._id && <div className='cursor-pointer' onClick={ExprienceModelOpen}><AddIcon /></div>
                                }
                            </div>

                            <div className='mt-5'>
                               {
                                userData?.exprience.map((item,index) =>{
                                    return (
                                         <div className=' p-2 border-t border-gray-300 flex justify-between'>

                                    <div>
                                        <div className='text-xl'>{item?.desigantion}</div>
                                        <div className='text-lg'>{item?.comapany_name }</div>
                                        <div className='text-lg text-gray-500'>{item?.duration}</div>
                                        <div className='text-lg text-gray-500'>{item?.location}</div>
                                    </div>
                                    {
                                          
                                    userData?._id===selfData?._id && <div className='cursor-pointer' onClick={() =>handleUpadeteExp(item._id,item)}><EditIcon /></div>
                                    }

                                </div>
                                    )
                                })
                               }

                            </div>


                        </Card>

                    </div>

                </div>





                {/* right side advimentent */}

                <div className='w-[26%] py-5 hidden md:block'>
                    <div className='sticky top-25'>
                        <AdventerCard />

                    </div>

                </div>

            </div>

            {imageSetModel && <Model title={"Upload Image"} close={handelImageModel}>

                <ImageModel isCirculer={circulerImage} handleEditFunc={handleEditFunc} selfData={selfData} />

            </Model>}

            {
                infoModel && <Model title='Edit Info' close={handelInfoModel}>

                    <InfoModel  handleEditFunc={handleEditFunc} selfData={selfData} />

                </Model>
            }

            {
                aboutModel &&
                <Model title="Edit About" close={hadelAboutModel}>

                    <AboutModel  handleEditFunc={handleEditFunc} selfData={selfData}/>

                </Model>
            }

            {
                exprienceModel && <Model title='Add Experience' close={hadelExprinceModel}>

                    <ExprienceModel handleEditFunc={handleEditFunc} selfData={selfData} upadeteExp={upadeteExp} setUpadeteExp={handleUpadeteExp} />

                </Model>
            }
            {
                messageModel && <Model title='Send Message' close={hadelMessageModl}>

                    <MessageModel handleEditFunc={handleEditFunc} selfData={selfData}  userData={userData}/>

                </Model>
            }

<ToastContainer/>
        </div>
    )
}

export default Profile
