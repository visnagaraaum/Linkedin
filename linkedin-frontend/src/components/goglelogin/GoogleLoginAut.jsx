import React from 'react'
import { GoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'

const GoogleLoginAut = () => {
  const navigate = useNavigate();

    const handleonSuscces = async (crdResponce) => {
      const token = crdResponce.credential
      const res = await axios.post('http://localhost:8080/api/auth/google',{token} ,{ withCredentials: true }).then((res) =>{
      localStorage.setItem('isLogin', 'true');
      localStorage.setItem('userInfo',JSON.stringify(res.data.user))
       props.ChangeLoginvalue(true);
      navigate("/feed");

      }).catch((err) =>{
        console.log(err);

      })

        

    }
  return (
    <div className=' w-full'>
      <GoogleLogin

        onSuccess={(credentialResponse)=> handleonSuscces(credentialResponse)}
  onError={() => {
    console.log('Login Failed');
  }}
/>
      
      
    </div>
  )
}

export default GoogleLoginAut;
