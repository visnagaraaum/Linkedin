import React, { useState ,useEffect} from 'react'
import Profilecard from '../../components/profileCard/Profilecard';
import axios from 'axios';

const MyNetwork = () => {
    const [text ,setText] = useState("Catch Up with Freiend");
    const [data,setData] = useState([]);

    const  handelfreind = async () =>{
        setText("Catch Up with Freiend");
    }
    const handelPandingreq =async () => {
        setText("Panding request");
    }

    const  getAllFreiends = async () =>{
        await axios.get('http://localhost:8080/api/auth/freindList',{withCredentials:true}).then(res =>{
          
            setData(res.data.friends);
        }).catch(err =>{
            console.log(err)
             alert("somthing weant wroand");
        })
    }

    const  getAllPandingFreiends = async () =>{
        await axios.get('http://localhost:8080/api/auth/passingFreindList',{withCredentials:true}).then(res =>{
           
            setData(res.data.paddingFriends);
        }).catch(err =>{
            console.log(err)
             alert("somthing weant wroand");
        })
    }

    useEffect(()=>{
        if(text==="Catch Up with Freiend"){
            getAllFreiends();
        }else{
            getAllPandingFreiends();
        }

    },[text]);

  return (
    <div className='xl:px-50 px-5  py-9 flex flex-col gap-5 w-full mt-5 bg-gray-100'>
       <div className='py-4 px-10 border w-full border-gray-300 flex justify-between my-5 text-xl bg-white rounded-xl'>
            <div>{text}</div>
            <div className='flex gap-3'>
                <button onClick={handelfreind} className={`p-1 border rounded-lg border-gray-300 cursor-pointer ${text==="Catch Up with Freiend" ? 'bg-blue-800 text-white': ""}`}> Freinds</button>
                <button onClick={handelPandingreq} className={`p-1 border rounded-lg border-gray-300 cursor-pointer ${text==="Panding request" ? 'bg-blue-800 text-white' : "" }`}>Panding request</button>
            </div>
       </div>
       <div className='flex h-[80vh] w-full   gap-7 flex-wrap items-center justify-center'>
        
            {
                data.map((item ,index) =>{
                    
                    return(
                        <div  className=' sm-w-full  md:w-[23%]'>
                           <Profilecard  key={index} data={item}/>
                        </div>
                    )
                })
            }
            {
                data.length===0 ? text==="Panding request" ? <div>No padding Freind yet</div> : <div>No freind Yet</div> : null

            }
         
       </div>
    </div>

  )
}

export default MyNetwork
