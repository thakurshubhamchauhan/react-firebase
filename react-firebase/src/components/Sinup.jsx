import React, { useState } from 'react'
import {getAuth,createUserWithEmailAndPassword} from 'firebase/auth'
import { app } from '../Firebase';
import { useNavigate } from 'react-router-dom';

const Sinup=()=> {
const [email,setEmail] = useState('');
const [password,setpassword] = useState('');

const navigate = useNavigate ()

 
    const submitHandler = (event)=>{
        event.preventDefault();
        const auth = getAuth(app)
        createUserWithEmailAndPassword(auth,email,password)
        .then(res=>{
            // console.log(res.user)
            navigate('/Login')

        })
        .catch(err=>{
            console.log(err);
            
        })
    }
  return (
    <div style={{color:'pink'}}>
      <h1>sinup page</h1>
      <form onSubmit={submitHandler}>
        <input onChange={(e)=>{setEmail(e.target.value)}} type='email' placeholder='email'/>
        <input onChange={(e)=>{setpassword(e.target.value)}} type='password' placeholder='password'/>
        <button type='submit'>Submit</button>
      </form>
    </div>
  )
}

export default Sinup
