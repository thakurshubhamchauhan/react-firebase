import React from 'react'
import { Link, Outlet } from 'react-router-dom'

function Dashboard() {
  return (
    <div style={{display:'flex', flexDirection:'row'}}>
    <div style={{width:'20%',backgroundColor:'pink',height:'99.9vh',padding:'20px' }} >
        <Link to='/shubham/addStudent'style={{color:'red', display:'block', padding:'9px'}} >Add student</Link>
        <Link to='/shubham/studentList' style={{color:'honeydew', display:'block', padding:'9px'}}>student list</Link>
        <Link to='/shubham/Shubham' style={{color:'black',display:'block',padding:'9px'}}>hello</Link>
        <Link to='/shubham/chauhan' style={{color:'green', display:'block',padding:'20px'}}>Hiiii</Link>
        <Link to='/shubham/home' style={{color:'yellow', importdisplay:'block',padding:'22px'}}>kkkk</Link>
        <Link to='/shubham/addFaculty'style={{color:'red', display:'block' ,padding:'22px' }} >Add Faclty</Link>
        <Link to='/shubham/home' style={{color:'black', display:'block', importdisplay:'block',padding:'22px'}}>Faclty</Link>
        {/* ager ham ko url m home/login aasa seen karna hai toh ya kaena hoga /deshord/chauhan aase */}
               <Link to='/sinup' style={{color:'black', display:'block', importdisplay:'block',padding:'22px'}}>Sinup</Link>
              <Link to='/sinup' style={{color:'black', display:'block', importdisplay:'block',padding:'22px'}}>Login</Link>
    </div>
    <div>
<Outlet/>
    </div>
    </div>
  )
}

export default Dashboard
