import React, { useState,useEffect } from 'react'
import Card from '../card/Card'
import ThumbUpAltIcon from '@mui/icons-material/ThumbUpAlt';
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import CommentIcon from '@mui/icons-material/Comment';
import SendIcon from '@mui/icons-material/Send';
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const Post = ({profile, item ,userData}) => {
    const [seeMore, setSeeMore] = useState();
    const [comment ,setComment] = useState(false);

    const [liked ,setLiked] = useState();
    const [noOfLike,setNoOfLike] = useState(item?.likes.length);

    const [commentText ,setCommentText] = useState("");
    const [comments ,setComments] = useState([]);

    useEffect( () =>{
        let selfId= userData?._id;
        item?.likes?.map((item) =>{
            if(item.toString() ===selfId.toString()){
                setLiked(true);
                return 
            }else{
                setLiked(false); 
            }
        })

    },[])
    const handlLikeFunc =async  () =>{

        await axios.post('http://localhost:8080/api/post/likeDislike',{postId :item?._id},{withCredentials:true}).then(res =>{
            
            if(liked){
                setNoOfLike(prev => prev-1)
                setLiked(false);
            }else{
                setLiked(true);
                setNoOfLike(prev => prev+1)
            }
        }).catch(err =>{
            console.log(err);
            alert("somthing weant wroand");
            
        })

    }

    const handelShowComment = async() =>{
        setComment(true);
        await axios.get(`http://localhost:8080/api/comment/${item?._id}`,{withCredentials:true}).then(res =>{
            setComments(res.data.comments)
        }).catch (err =>{
           alert("somthing weant wroand"); 
        })
        
    }
    const sendComment = async() =>{
        if(commentText.trim().length=== 0) return toast.error("please enter comment text "); 
        await axios.post('http://localhost:8080/api/comment/',{postId:item._id , comment:commentText},{withCredentials:true}).then(res =>{
            setComments(prevComments => [res.data.comment, ...prevComments]);
        }).catch (err =>{
           alert("somthing weant wroand"); 
        })
    }
    const lore = item?.desc


    const copyToClipBoard = async () =>{
        try{
            let string =`http://localhost:5174/profile/${item?.user?._id}/allActivity/${item?._id}`;
            await navigator.clipboard.writeText(string);
            toast.success("copied to clipbord!");
        }catch (err) {
            console.error("failed to copy",err);
        }

    };
    
    
    return (
        <Card padding={0}>
            <div className='flex gap-3 p-4 '>
                <Link to={`/profile/${item?.user?._id}`}>
                   <img className=" size-12 rounded-full cursor-pointer border-2 border-white" src={item?.user?.profile_pic}></img>
                </Link>
                <div >
                    <div className='text-lg font-semibold'>{item?.user?.f_name}</div>
                    <div className='text-xs text-gray-500'>{item?.user?.headline}</div>

                </div>

            </div>
            {
                lore && <div className='text-md p-4 my-3 whitespace-pre-line '>
                {seeMore ? lore : `${lore.slice(0, 50)}${lore.length>50?  '...':'.'}`} {lore.length<50 ? null :<span className='text-gray-500 cursor-pointer' onClick={() => setSeeMore(prev => !prev)} >{seeMore ? "see Less" : "see more"}</span>}
            </div>
            }
            
           {
            item?.imageLink &&  <div className='w-full h-75'>
                <img className='w-full h-full' src={item?.imageLink}></img>
            </div>
           }
            <div className='my-2 p-4 flex justify-between items-center'>
                <div className='flex gap-1 items-center '>
                    <ThumbUpAltIcon sx={{ color: "blue", fontSize: 15 }} /> <div>{noOfLike} Likes</div>
                </div>
                <div className='flex gap-1 items-center '>
                    <div className='text-sm text-gray-600'>{item?.comments} comments</div>
                </div>



            </div>
            
         {!profile &&    <div className='flex p-1 '>
                <div onClick={handlLikeFunc} className='w-[33%] justify-center gap-2 flex items-center border-r border-gray-100 p-2  cursor-pointer hover:bg-gray-100'>{liked ? <ThumbUpAltIcon sx={{ color: "blue" }} /> :<ThumbUpOffAltIcon  />}{liked ? 'liked' :'like'}</div>
                <div onClick={handelShowComment} className='w-[33%] justify-center gap-2 flex items-center border-r border-gray-100 p-2  cursor-pointer hover:bg-gray-100'> <CommentIcon />Comment</div>
                <div onClick={copyToClipBoard} className='w-[33%] justify-center gap-2 flex items-center border-r border-gray-100 p-2  cursor-pointer hover:bg-gray-100'><SendIcon /> Share</div>

            </div> }

           

        {!profile &&   <div className='p-4 w-full '>
                <div className='flex gap-2 items-center'>
                    <img className=" size-12 rounded-full cursor-pointer border-2 border-white" src={userData?.profile_pic}></img>
                    <div className='w-full flex gap-2  ' >
                        <input  onChange={(e) => setCommentText(e.target.value)}  placeholder='Add a Comment..' className='w-full rounded-3xl  border px-3 py-5 hover:bg-gray-100'></input>
                        <button type='submit' className='cursor-pointer bg-blue-800 text-white rounded-3xl py-1 px-3' onClick={sendComment}>Send</button>

                    </div>
                </div>
            

                {/* other comment show section */}

                 <div className='w-full p-4 '>
                    
                    {
                        comments.map((item,index) =>{
                            return(
                                <Link to={`/profile/${item?.user?._id}`} className='my-4'>
                        <div className="flex gap-3">
                             <img className=" size-10 rounded-full cursor-pointer border-2 border-white"  src={item?.user?.profile_pic}></img>
                            <div className='cursor-pointer'>
                                <div className='text-md'>{item?.user?.f_name}</div>
                                <div className='text-sm text-gray-500'>{item?.user?.headline}</div>
                            </div>
                        </div>

                    

                     <div className='px-11 my-2'>
                       {item?.comment}
                     </div>
                    </Link>
                            )
                        })
                    }



                </div> 

            </div>}

<ToastContainer/>
        </Card>
    )
}

export default Post
