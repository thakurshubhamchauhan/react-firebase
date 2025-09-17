import React, { useState } from 'react'
import {getDatabase,ref,set} from 'firebase/database'

import { app } from './Firebase'
import { useNavigate } from 'react-router-dom'
const AddStudent = ()=> {
    const [name,setName] =useState('')
    const [phone,setPhone] =useState(null)
    const [email,setEmail] = useState('')
    const [student,setStudent] = useState('')
    const [id,setId] = useState(null)
    const [rome,setRome] = useState('')
    const navigate = useNavigate()
    

    const submitHandler =(event)=>{
        event.preventDefault();
        const db =getDatabase(app)
    
        set(ref(db,'shuham/Student/'+name),{
            student:name,
            phone:phone,
            email:email,
            Student:student,
            Id:id,
            rome:rome
        }).then(res=>{
            navigate('shubham/studentList')
        }).catch(err=>{
            console.log(err)
        })
    }
  return (
    <div>
      <h1>FEEL THIS</h1>
      <form style={{display:'block', backgroundColor:'hotepink' ,shadow:'20px',width:'99%' }} onSubmit={submitHandler}>
        <input onChange={(e)=>setName(e.target.value)}    type="text" placeholder='student name ' style={{display:'block' ,padding:'2px', gap:'80px',margin:'20px',width:'400px',height:'20px'}} />
        <input onChange={(e)=>setPhone(e.target.value)}  type="number" placeholder='student number'style={{display:'block ',padding:'2px', gap:'80px',margin:'20px',width:'400px',height:'20px' }} />
        <input onChange={(e)=>setEmail(e.target.value)}  type="email"  placeholder='pless email'style={{display:'block ',padding:'2px', gap:'80px',margin:'20px',width:'400px',height:'20px'}} />
        <input onChange={(e)=>setStudent(e.target.value)} type="id"  placeholder='student Id'style={{display:'block ',padding:'2px', gap:'80px',margin:'20px',width:'400px', height:'20px'}} />
        <input onChange={(e)=>setId(e.target.value)} type="room" placeholder='Rome number' style={{display:'block ',padding:'2px', gap:'80px',margin:'20px',width:'400px',height:'20px'}}/>
        <input onChange={(e)=>setRome(e.target.value)} type="text" placeholder='addres'style={{display:'block ',boxShadow:'20px',padding:'2px', gap:'80px',margin:'20px',width:'400px',height:'20px'}}/>
<button type='submit' style={{height:'40px'}} >Submit</button>
      </form>
      
    </div>
  )
}

export default AddStudent
