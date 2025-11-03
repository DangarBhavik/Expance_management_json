import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Create() {

    const [data , setData] = useState({
        name: "",
        amount: "",
        category: "",
        date:""

});

    const Navigate = useNavigate();

    const handleSubmit = (event)=>{
        event.preventDefault();
        axios.post("http://localhost:5000/expanses")
        .then(((res)=>{
            setData(res.data)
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
        <input type="text" name='title' placeholder='Enter title ' onChange={(e)=> setData(...data ,e.target.value)}/>

        <label htmlFor="#">Enter Amount</label>
        <input type="number" name='amount' placeholder='Enter amount ' onChange={(e)=> setData(...data , e.target.value)}/>

        <label htmlFor="#">Enter category</label>
        <input type="text" name='category' placeholder='Enter category ' onChange={(e)=> setData(...data ,e.target.value)}/>

        <label htmlFor="#">Enter date of Expance</label>
        <input type="number" name='date' placeholder='Enter date ' onChange={(e)=> setData(...data,e.target.value)}/>

        <button type='submit'>Submit</button>

      </form>
      </div>
    </>
  );
}

export default Create;