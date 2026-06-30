import React, { useState } from 'react'
import axios from 'axios';

const ImageModel = ({isCirculer ,selfData,handleEditFunc}) => {
    const [imageUrl , setImageUrl] = useState(isCirculer ? selfData?.profile_pic : selfData?.cover_pic);

 const handleInputImage  = async (e) =>{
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

    const handleImageSubmit = async () =>{
        let {data} = {...selfData}
        if(isCirculer){
            data = {...data ,['profile_pic'] :imageUrl}
        }else{
             data = {...data ,['cover_pic'] :imageUrl}
        }
        handleEditFunc(data);
    }


  return (
    <div className='p-5 relative items-center flex flex-col h-full'>

        {
            isCirculer ? ( 
                <img className='rounded-full size-37.5' src={imageUrl}></img>
            ) : (
                <img className='rounded-xl  w-full h-50 object-cover' src={imageUrl}></img>
            )
        }

        <label htmlFor='btn-submit' className='absolute top-80 botom-10 left-0 p-3 bg-blue-900 text-white rounded-2xl cursor-pointer' >Upload</label>
       <input id='btn-submit' className='hidden' type='file' onChange={handleInputImage}></input>

       <div className='absolute top-80 botom-10 right-0 p-3 bg-blue-900 text-white rounded-2xl cursor-pointer' onClick={handleImageSubmit}>Submit</div>
       
    </div>
  )
}

export default ImageModel
