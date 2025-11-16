import {useState,useEffect} from "react";
import axios from "axios";

export default function StudentCRUD(){
 const [students,setStudents]=useState([]);
 const [form,setForm]=useState({name:"",email:""});

 const load=async()=>{setStudents((await axios.get("http://localhost:5001/api/students")).data);};
 useEffect(()=>{load();},[]);

 const add=async()=>{await axios.post("http://localhost:5001/api/students",form);load();};
 const update=async(id)=>{await axios.put("http://localhost:5001/api/students/"+id,form);load();};
 const remove=async(id)=>{await axios.delete("http://localhost:5001/api/students/"+id);load();};

 return(<div>
  <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})}/>
  <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})}/>
  <button onClick={add}>Add</button>
  {students.map(s=><div key={s._id}>
    {s.name} - {s.email}
    <button onClick={()=>update(s._id)}>Edit</button>
    <button onClick={()=>remove(s._id)}>Delete</button>
  </div>)}
 </div>);
}