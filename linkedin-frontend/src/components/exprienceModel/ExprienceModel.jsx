import React, { useState } from 'react'
import axios from 'axios';

const ExprienceModel = ({handleEditFunc,selfData,setUpadeteExp,upadeteExp}) => {


  const [data,setData] = useState({
    desigantion : upadeteExp?.clicked ? upadeteExp?.data?.desigantion :"",
    comapany_name:upadeteExp?.clicked ? upadeteExp?.data?.comapany_name :"",
    duration:upadeteExp?.clicked ? upadeteExp?.data?.duration :"", 
    location :upadeteExp?.clicked ? upadeteExp?.data?.location :""});

   const handlInput = (event, key) =>{
    setData({...data,[key]:event.target.value});
  }

  const handleExprienceSubmit =  () =>{

    const handleNewExperienceUpadSave = async () =>{
  
      let newFilterData =selfData?.exprience.filter((item) => item._id !==upadeteExp?.data?._id);
      let newArr =[...newFilterData,data]
      let newData = {...selfData,exprience:newArr};
      handleEditFunc(newData);
  
      
    }
    if(upadeteExp?.clicked) return handleNewExperienceUpadSave();
    let exparr= [...(selfData?.exprience || []),data];
    let newData = {...selfData,exprience:exparr};
    handleEditFunc(newData);
  }
  const handleExprienceDelete = () =>{
    let newFilterData =selfData?.exprience.filter((item) => item._id !==upadeteExp?.data?._id);
    let newData = {...selfData,exprience:newFilterData};
     handleEditFunc(newData);



  } 

  const hello = () =>{
    console.log("hello");
    console.log(upadeteExp?.clicked);
  }

  return (
    <div className='mt-8 w-full h-87.5 overflow-auto'>

           <div className='w-full mb-4'>
            <label htmlFor='fullname'>Role*</label>
            <br/>
            <input id='fullname' type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Enter Role' value={data.desigantion} onChange={(e) => handlInput(e,'desigantion')}></input>

        </div>
         <div className='w-full mb-4'>
            <label htmlFor='fullname'>Comapany*</label>
            <br/>
            <input id='fullname' type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Enter Company name' value={data.comapany_name} onChange={(e) => handlInput(e,'comapany_name')}></input>

        </div>
          <div className='w-full mb-4'>
            <label htmlFor='fullname'>Duration*</label>
            <br/>
            <input id='fullname' type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Duration' value={data.duration} onChange={(e) => handlInput(e,'duration')}></input>

        </div>
          <div className='w-full mb-4'>
            <label htmlFor='fullname'>Place*</label>
            <br/>
            <input id='fullname' type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Enter company location' value={data.location} onChange={(e) => handlInput(e,'location')}></input>

        </div >

        <div className='flex justify-between'>


      <div className=' w-fit p-3 bg-blue-900 text-white rounded-2xl cursor-pointer' onClick={handleExprienceSubmit} >Submit</div>
      {
        upadeteExp?.clicked && 
        <div className=' w-fit p-3 bg-blue-900 text-white rounded-2xl cursor-pointer' onClick={handleExprienceDelete} >Delete</div>
        
      }
      </div>

    </div>
  )
}

export default ExprienceModel
