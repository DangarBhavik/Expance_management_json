import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Create() {

    const [data , setData] = useState({
        title: "",
        amount: "",
        category: "",
        date:""

});

    const Navigate = useNavigate();

    const handleSubmit = (event)=>{
        event.preventDefault();
        axios.post("http://localhost:5000/expanses",data)
        .then(((res)=>{
            
            console.log(data)
        } ))
        .catch((err)=>console.log(err))


    }
  return (
    <>
    <div>
        <h2>Create New Expance</h2>
    </div>
    <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="#">Enter Title</label>
        <input type="text" name='name' placeholder='Name' onChange={e=>setData({...data,title: e.target.value})}/>

        <label htmlFor="#">Enter Amount</label>
        <input type="number" name='amount' placeholder='Enter amount ' onChange={e=>setData({...data,amount: e.target.value})}/>

        <label htmlFor="#">Enter category</label>
        <input type="text" name='category' placeholder='Enter category ' onChange={e=>setData({...data,category: e.target.value})}/>

        <label htmlFor="#">Enter date of Expance</label>
        <input type="number" name='date' placeholder='Enter date ' onChange={e=>setData({...data,date: e.target.value})}/>

        <button >Submit</button>

      </form>
      </div>
    </>
  );
}

export default Create;