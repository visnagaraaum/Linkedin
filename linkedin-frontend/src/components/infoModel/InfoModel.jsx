import React, { useState } from 'react'


const InfoModel = ({handleEditFunc,selfData}) => {

  const [data,setData] = useState({f_name:selfData?.f_name,headline:selfData?.headline,curr_location:selfData?.curr_location,curr_company:selfData?.curr_company});

  const handlInput = (event, key) =>{
    setData({...data,[key]:event.target.value});
  }
  const handleSave = async() =>{
    const newData = {...selfData,...data};
    handleEditFunc(newData);
  }
  return (
    <div className='mt-8 w-full h-87.5 overflow-auto'>

        <div className='w-full mb-4'>
            <label htmlFor='fullname'>Full Name*</label>
            <br/>
            <input id='fullname'  type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Enter the full Name' value={data.f_name} onChange={(e) => handlInput(e,'f_name')}></input>

        </div>

          <div className='w-full mb-4'>
            <label htmlFor='headline'>Headline*</label>
            <br/>
            <textarea id='headline' cols={10} rows={3} className='p-2 mt-1 w-full border rounded-md' value={data.headline} onChange={(e) => handlInput(e,'headline')} ></textarea>

        </div>

          <div className='w-full mb-4'>
            <label htmlFor='fullname'>Cuurent Company*</label>
            <br/>
            <input id='fullname' type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Infosys ltd.' value={data.curr_company} onChange={(e) => handlInput(e,'curr_company')} ></input>

        </div>
          
          <div className='w-full mb-4'>
            <label htmlFor='fullname'>Current Location*</label>
            <br/>
            <input id='fullname' type='text' className='p-2 mt-1 w-full border rounded-md' placeholder='Delhi,India' value={data.curr_location} onChange={(e) => handlInput(e,'curr_location')}></input>

        </div>

             <div className=' w-fit p-3 bg-blue-900 text-white rounded-2xl cursor-pointer' onClick={handleSave}>Submit</div>



      
    </div>

    
  )
}

export default InfoModel
