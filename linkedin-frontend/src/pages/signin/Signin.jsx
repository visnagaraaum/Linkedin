import React, { useState,useEffect } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import GoogleLoginAut from '../../components/goglelogin/GoogleLoginAut';
  import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios'

const Signin = (props) => {
  const [loginFild,setLoginFild] = useState({email:"",password:""});
  const navigate = useNavigate();

  const onChangeInput = (event,key) =>{

    setLoginFild({...loginFild,[key] : event.target.value});
    

  }

  const handleLogin =async () =>{
   if (!loginFild.email.trim() || !loginFild.password.trim()) {
  return toast.error("Please fill the credentials");
}
     await axios.post('http://localhost:8080/api/auth/login',loginFild,{ withCredentials: true }).then((res) =>{
      props.ChangeLoginvalue(true);
      localStorage.setItem('isLogin', 'true');
      localStorage.setItem('userInfo',JSON.stringify(res.data.UserExits))
      navigate('/feed');
    }).catch((err) =>{
      console.log(err)
      toast.error(err?.response?.data?.error)
    });

  }

  return (
    
     <div className='w-full flex flex-col items-center justify-center h-screen'>

      <div className='w-[85%] md:w-[28%] shadow-xl rounded-sm box p-10 mb-5 '>

        <div className='flex justify-center'><div className='text-3xl '>Sign in</div></div>

             <div className='flex justify-center mt-5'>
            <div className='my-2 flex  mx-auto mt-4  bg-white gap-2 rounded-3xl w-100  text-black text-center justify-center p-2  cursor-pointer'>
          <GoogleLoginAut ChangeLoginvalue={props.ChangeLoginvalue}/>
        </div>
        </div>

           <div className=' flex items-center gap-2'>
                <div className='border-b-2 border-gray-400 w-[50%]'></div> <div className='text-xl'>or</div> <div className='border-b-2 border-gray-400 w-[50%] my-6'></div>
                
            </div>

            <div className='flex flex-col gap-4'>
                <div>
                    <label htmlFor='email' >Email</label>
                    <input type='text' value={loginFild.email} onChange={(e) =>onChangeInput(e,'email')} className=' w-full text-xl border-2 rounded-lg py-1 px-5' placeholder='Email' ></input>
                </div>
                 <div>
                    <label htmlFor='password' >Password</label>
                    <input type='password' value={loginFild.password} onChange={(e) =>onChangeInput(e,'password')} className=' w-full text-xl border-2 rounded-lg py-1 px-5' placeholder='Password'></input>
                </div>
                  <div className='w-full bg-blue-800 hover:bg-blue-900  text-white py-2 px-4 rounded-xl text-center cursor-pointer  text-xl my-2 mt-2 ' onClick={handleLogin}>Login</div>
            </div>






      </div>

      <div className='mt-4 mb-10 '>New to LinkedIn ?<Link to={'/signup'} className='text-blue-800'>Join now</Link></div>
      <ToastContainer/>
     </div>
    
  )
}

export default Signin
