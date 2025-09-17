import React, { useState } from 'react'
import {collection,addDoc,getFirestore} from 'firebase/firestore'
import { app } from './Firebase'
function AddFaculty() {
    const [name,setName] = useState ('')
    const [phone,setPhone] = useState(null)
    const submitHandler = async(event) =>{
        event.preventDefault();
        console.log(name,phone)
        const db= getFirestore(app)
        const docRef = await addDoc (collection(db,'faculty'),{
            facultyname:name,
            phoneNumbar:Number
        })
        console.log(docRef,docRef.id);
        
    }
  return (
    <div>
      <h1>ad fuclty</h1>
      <form onSubmit={submitHandler}>
<input onChange={(e)=> setName(e.target.value)} placeholder='fullname' />
<input onChange={(e)=> setPhone(e.target.value)} placeholder='phonenumber'/>
<button type='submit'>Sumbit</button>

      </form>
    </div>
  )
}

export default AddFaculty
