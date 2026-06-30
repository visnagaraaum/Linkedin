import React, {useState, useEffect } from 'react'

const SepareteConver = ({item,owenData ,handleSelectCon,activeConvId}) => {


    const [memberData,setMemberData] = useState();

   

    useEffect(()=>{
        let owenId = owenData?._id;
        let arr =item?.members?.filter((it) =>it._id !==owenId);
        setMemberData(arr[0]);

    },[])
     const passTheValue = () =>{
        handleSelectCon(item?._id,memberData);
        console.log(memberData);
    }

    return (
        <div onClick={passTheValue}  className={`flex items-center  w-full cursor-pointer border-b border-gray-300 gap-3 p-1 hover:bg-gray-300 ${activeConvId===item?._id ? 'bg-gray-200' : ''}`}>
            <div className='mx-2'>
                <img className='size-12 rounded-full cursor-pointer' src={memberData?.profile_pic}></img>
            </div>
            <div className='mx-2'>
                <div className='text-md '>{memberData?.f_name}</div>
                <div className='text-sm text-gray-500'>{memberData?.headline}</div>
            </div>
        </div>
    )
}

export default SepareteConver
