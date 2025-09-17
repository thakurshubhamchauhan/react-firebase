import React, { useState } from 'react'
import {getAuth,GoogleAuthProvider,signInWithEmailAndPassword, signInWithPopup} from 'firebase/auth'
import { app } from '../Firebase';
import { useNavigate } from 'react-router-dom';
const Login=()=> {
const [email,setEmail] = useState('');
const [password,setpassword] = useState('');

const navigate = useNavigate ()

 
    const submitHandler = (event)=>{
        event.preventDefault();
        const auth = getAuth(app)
        signInWithEmailAndPassword(auth,email,password)
        .then(userData=>{
            console.log(userData.user)
            navigate('/shubham')

        })
        .catch(err=>{
            console.log(err);
            
        })
    }
    const loginWithGoogle = () =>{
      const auth = getAuth(app)
        const Provider =new GoogleAuthProvider()
        signInWithPopup(auth,Provider)
      .then((result)=>
        {console.log(result)
          

      })
      .catch(err=>{
        console.log(err)
      })
    }
  return (
    <div>
      <h1>login page</h1>
      <form onSubmit={submitHandler}>
        <input onChange={(e)=>{setEmail(e.target.value)}} type='email' placeholder='email'/>
        <input onChange={(e)=>{setpassword(e.target.value)}} type='password' placeholder='password'/>
        <button type='submit'>login</button>
        <button onClick={loginWithGoogle}>login with Google</button>
      </form>
    </div>
  )
}

export default Login
