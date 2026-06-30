import React ,{ useState,useEffect } from 'react'
import { Link,useNavigate } from 'react-router-dom'
import GoogleLoginAut from '../../components/goglelogin/GoogleLoginAut';
  import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios'


function Signup(props) {
    const [registerFild,setRegisterFild] = useState({email:"",password:"",f_name:""});
    const navigate = useNavigate();

const onChangeInput = (event,key) =>{

    setRegisterFild({...registerFild,[key] : event.target.value});
    

  }

  const handleRegister = async () =>{
   if (
      !registerFild.email.trim() ||
      !registerFild.password.trim() ||
      !registerFild.f_name.trim()
    ) {
      return toast.error("Please fill all credentials");
    }  
            await axios.post('http://localhost:8080/api/auth/registre',registerFild).then((res) =>{
                toast.success("Registration Successful");
                 setRegisterFild({...registerFild,email:"",password:"",f_name:""})
                navigate('/login')
            }).catch((err) =>{
                console.log(err)
                 toast.error(err?.response?.data?.error)
            })

  }
  return (
    <div className='w-full flex flex-col items-center justify-center h-screen'>
        <div className='text-4xl mb-5 '>Make the most of your professional life</div>
        <div className='w-[85%] md:w-[28%] shadow-xl rounded-sm box p-10 mb-5 '>

            <div className='flex flex-col gap-4'>
                <div>
                    <label htmlFor='email' >Email</label>
                    <input value={registerFild.email} onChange={(e) =>{onChangeInput(e,'email')}} type='text' className=' w-full text-xl border-2 rounded-lg py-1 px-5' placeholder='Email' ></input>
                </div>
                 <div>
                    <label htmlFor='password' >Password</label>
                    <input value={registerFild.password} onChange={(e) =>{onChangeInput(e,'password')}} type='password' className=' w-full text-xl border-2 rounded-lg py-1 px-5' placeholder='Password'></input>
                </div>
                 <div>
                    <label htmlFor='full_name' >Full name</label>
                    <input value={registerFild.f_name} onChange={(e) =>{onChangeInput(e,'f_name')}} type='text' className=' w-full text-xl border-2 rounded-lg py-1 px-5' placeholder='Full Name' ></input>
                </div>

                <div onClick={handleRegister} className='w-full bg-blue-800 hover:bg-blue-900  text-white py-2 px-4 rounded-xl text-center cursor-pointer  text-xl my-2 mt-2 '>Register</div>
                 


            </div>

            <div className=' flex items-center gap-2'>
                <div className='border-b-2 border-gray-400 w-[50%]'></div> <div className='text-xl'>or</div> <div className='border-b-2 border-gray-400 w-[50%] my-6'></div>
                
            </div>

            <div className='flex justify-center'>

            <div className='my-2 flex  mx-auto mt-4  bg-white gap-2 rounded-3xl w-100  text-black text-center justify-center p-2  cursor-pointer'>
         <GoogleLoginAut ChangeLoginvalue={props.ChangeLoginvalue}/>
        </div>

        </div>

        </div>

        <div className='mt-4 mb-10'>Already On LinkedIn ? <Link to={'/login'} className='text-blue-900 cursor-pointer'>Sign in</Link></div>
    <ToastContainer />
    </div>
  )
}

export default Signup
