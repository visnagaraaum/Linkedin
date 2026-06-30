import { useState ,useEffect} from 'react'


import './App.css'
import Navbar1 from './components/NavbarV1/navbar1'
import Landingpage from './pages/Landinpage/landingpage'
import Footer from './components/footer/Footer'
import {Routes,Route,Navigate} from 'react-router-dom';
import Signup from './pages/signup/Signup'
import Signin from './pages/signin/Signin'
import Navebar2 from './components/navebarv2/Navbar2'
import Feeds from './pages/feeds/Feeds'
import MyNetwork from './pages/mynetwork/myNetwork'
import Resume from './pages/resume/Resume'
import Message from './pages/message/Message'
import Notification from './pages/notification/Notification'
import Profile from './pages/profile/Profile'
import AllActivity from './pages/allActivity/AllActivity'
import SigleActivity from './pages/sigleActivity/SigleActivity'

import axios from 'axios'


function App() {
 
  const [isLogin,setIsLogin ] = useState(localStorage.getItem('isLogin'));
  const ChangeLoginvalue = (val) =>{
      setIsLogin(val);
  }





  return (
    <div className=' bg-gray-100 w-full h-full box-border'>
     
       { isLogin ? <Navebar2/> : <Navbar1/>}
       <Routes>
         <Route path='/' element={isLogin ? <Navigate to={'/feed'}/> :<Landingpage ChangeLoginvalue={ChangeLoginvalue}/>}></Route>

         <Route path='/signup' element={isLogin ? <Navigate to={'/feed'}/> :  <Signup ChangeLoginvalue={ChangeLoginvalue}/>}></Route>
         
         <Route path='/login' element={isLogin ? <Navigate to={'/feed'}/> :  <Signin ChangeLoginvalue={ChangeLoginvalue}/>} ></Route>

         <Route path='/feed' element={isLogin ?  <Feeds/> :<Navigate to={'/login'}/>}></Route>

         <Route path='/myNetwork' element={isLogin ?<MyNetwork/>:<Navigate to={'/login'}/>}></Route>

         <Route path='/resume' element={isLogin ?<Resume/>:<Navigate to={'/login'}/>}></Route>

         <Route path='/message'  element={isLogin ?<Message/>:<Navigate to={'/login'}/>}></Route>

         <Route path='/notification' element={isLogin ?<Notification/>:<Navigate to={'/login'}/>}></Route>

         <Route path='/profile/:id' element={isLogin ?<Profile/>:<Navigate to={'/login'}/>}></Route>

         <Route path='/profile/:id/allActivity' element={isLogin ?<AllActivity/>:<Navigate to={'/login'}/>}></Route>

         <Route path='/profile/:id/allActivity/:postId' element={isLogin ?<SigleActivity/>:<Navigate to={'/login'}/>}></Route>


       </Routes>
       
       <Footer/>
    </div>
       
  )
}

export default App
