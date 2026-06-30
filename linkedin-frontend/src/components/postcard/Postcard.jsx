import React, { useState } from 'react'
import ImageIcon from '@mui/icons-material/Image';
  import { ToastContainer, toast } from 'react-toastify';
  import axios from 'axios';

  // presetname = linkdinClone
// cloudname =doqx7cumz

const Postcard = (props) => {
    const [imageUrl ,setImageUrl] = useState(null);
    const [desc,setDesc] = useState("");

    const SubmitHandle = async () =>{
        
        if(desc.trim().length === 0 && !imageUrl) return toast.error("please enter any fild"); 

        await axios.post('http://localhost:8080/api/post/',{desc,imageLink:imageUrl},{withCredentials:true}).then(res =>{
            window.location.reload();
        }).catch( err =>{
            console.log(err)
            toast.error(err?.response?.data?.error)
        })

    }
    const handleUploadImage  = async (e) =>{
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
        }

    }
  return (
    <div  className='mt-5'>
        <div className='flex gap-4 items-center '>
<div className='relative'><img className=" size-15 rounded-full" src={props?.userData?.profile_pic}></img></div>

        <div className='text-2xl'>{props?.userData?.f_name}</div>
        </div>
        <div>
            <textarea onClick={(e) => setDesc(e.target.value)} rows={5} cols={50} placeholder='What do you want to talk about?' className='my-3 outline-0 text-xl p-2'></textarea>
        </div>
        {
            imageUrl && <div>
             <img className='size-20 rounded-xl' src={imageUrl}></img>

        </div>
        }
        <div className='flex justify-between items-center '>
            <div className='my-5'>
                <label  className='cursor-pointer ' htmlFor='inputfile' ><ImageIcon /></label>
                <input type='file' className='hidden' id='inputfile' onChange={handleUploadImage}></input>

            </div>
            <div className='cursor-pointer bg-blue-950 text-white py-1 px-3 rounded-2xl h-fit' onClick={SubmitHandle}>Post</div>
            
        </div>
        <ToastContainer/>
      
    </div>
  )
}

export default Postcard
