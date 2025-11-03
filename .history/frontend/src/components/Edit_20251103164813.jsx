import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';


function Edit() {

    const {id} = useParams();
        const [values , setValues]=useState({
        title : "",
        amount: "",
        category : "",
        date : ""
        

})

    useEffect(() => {
        axios.get("http://localhost:5000/expanses/"+ id)
            .then(res => setValues(res.data))
            .catch(err => console.log(err))
    },[])


const Navigate = useNavigate();
const handleUpate = (event)=>{
    
    event.preventDefault();
    axios.put("http://localhost:5000/expanses/"+ id,values)
    .then(res=> Navigate("/"))
    .then(err => console.log(err))
}

  return (
     <>
    <div>
      <div>
        <h1>Edit User</h1>
      </div>
      <form onSubmit={handleUpate}>
        <div>
            <input type="text" name='title' placeholder="title" value={`${values.title}`} onChange={e=>setValues({...values,title: e.target.value})}/>
        </div>
         <div>
            <input type="number" name='amount' placeholder='amount' value={`${values.amount}`} onChange={e=>setValues({...values,amount: e.target.value})}/>
        </div>
         <div>
            <input type="text" name='category' placeholder='category' value={`${values.category}`} onChange={e=>setValues({...values,category: e.target.value})}/>
        </div>
         <div>
            <input type="text" name='date' placeholder='date' value={`${values.date}`} onChange={e=>setValues({...values,date: e.target.value})}/>
        </div>
         
        <button>Update</button>
      </form>
      </div>
    </>
  );
}

export default Edit;