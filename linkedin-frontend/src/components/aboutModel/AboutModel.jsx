import React ,{useState}from 'react'
import axios from 'axios';

const AboutModel = ({handleEditFunc,selfData}) => {
const [data,setData] = useState({about:selfData?.about,skillInp:selfData?.skills?.join(','),resume:selfData?.resume});

 const handlInput = (event, key) =>{
    setData({...data,[key]:event.target.value});
  }
 const handleInputImage  = async (e) =>{
        const files = e.target.files;
        const data = new FormData();
        data.append('file',files[0])
        data.append('upload_preset','linkdinClone');
        try{

            const responce = await axios.post("https://api.cloudinary.com/v1_1/doqx7cumz/image/upload",data)
            const imageUrl = responce.data.url;
            console.log(responce);
            setData({...data,resume:imageUrl});

        }catch(err){
            console.log(err);
        }

    }
    
    const handleSave = async() =>{
      let arr = data?.skillInp?.split(',');

    let newData = {...selfData,about:data.about,skills:arr,resume:data.resume};
    handleEditFunc(newData);
  }



  return (
      
      <div className='my-8'>
        <div className='w-full mb-4'>
            <label htmlFor='headline'>Headline*</label>
            <br/>
            <textarea id='headline' cols={10} rows={3} className='p-2 mt-1 w-full border rounded-md' value={data.about} onChange={(e) => handlInput(e,'about')} >{data.about}</textarea>

        </div>

           <div className='w-full mb-4'>
            <label htmlFor='headline '>Skills* (Add by separating comma)</label>
            <br/>
            <textarea id='headline' cols={10} rows={3} className='p-2 mt-1 w-full border rounded-md' value={data.skillInp} onChange={(e) => handlInput(e,'skillInp')}>{data.skillInp}</textarea>

        </div>

        <div className='w-full mb-4'>
            <label htmlFor='resume-upload' className=' left-0 p-2 bg-blue-900 text-white rounded-lg  cursor-pointer' >Upload Resume</label>
       <input id='resume-upload' className='hidden' type='file' onChange={handleInputImage}></input>
        </div>
       {
        data.resume &&  <div className='my-2'>{data.resume}</div>
       }

    <div className='bg-blue-900 text-white w-fit py-1 px-3  cursor-pointer rounded-2xl' onClick={handleSave}>Save</div>

    </div>
      
  )
}

export default AboutModel
