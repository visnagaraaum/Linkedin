import axios from 'axios';
import React, { useState } from 'react'


const MessageModel = ({selfData,userData}) => {

  const [message ,setMessage] = useState("");

  const handleSendMessage = async () =>{
    await axios.post('http://localhost:8080/api/conversation/add-conversation',{reciverId:userData?._id,message},{withCredentials:true}).then(res =>{
     console.log(res);
      window.location.reload();
    }).catch(err =>{
       console.log(err)
   alert("somthing weant wroand"); 
    })
  }

  return (
    <div className='my-3'>
          <div className='w-full mb-4'>
            <label htmlFor='headline '></label>
            <br/>
            <textarea  onChange={(e) =>{setMessage(e.target.value)}} id='headline'  placeholder='Enter The message' cols={10} rows={10} className='p-2 mt-1 w-full border rounded-md' ></textarea>

        </div>

              <div onClick={handleSendMessage}  className=' w-fit p-3 bg-blue-900 text-white rounded-2xl cursor-pointer'>Send</div>
    </div>
  )
}

export default MessageModel
