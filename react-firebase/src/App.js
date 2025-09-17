
import './App.css';

import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './Dashboard';
import AddStudent from './AddStudent';
import StudentList from './StudentList';
import Shubham from './Shubham';
import Chauhan from './Chauhan';
import Home from './Home';
import AddFaculty from './AddFaculty';
import Sinup from './components/Sinup';
import Login from './components/Login';


const myRouter = createBrowserRouter([
  {path:'',Component:Sinup},
  {path:'login',Component:Login},
{path:'sinup',Component:Sinup},

// ager ham aase psth:'' karte hai toh local host opne hoga matlab web site par home page jase dekhaga 404 errer page nahi 
  {path:'shubham',Component:Dashboard,children:[
     {path:'',Component:StudentList},
    {path:'addStudent',Component:AddStudent},
    {path:'studentList',Component:StudentList},
    {path:'shubham',Component:Shubham},
    {path:'chauhan',Component:Chauhan},
    {path:'home',Component:Home},
    {path:'addFaculty' , Component:AddFaculty},
    
    

  ]}
])


function App() {
  return (
    < >
  <RouterProvider  router={myRouter}/>
    </>
  );
}

export default App;
