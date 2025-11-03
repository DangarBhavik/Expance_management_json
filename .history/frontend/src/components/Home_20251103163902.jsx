import React, { useEffect , useState } from 'react';
import axios from "axios";
import { Link } from 'react-router-dom';

function Home() {

    const [data , setData] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/expanses")
        .then(res=>setData(res.data))
        .catch((err)=>console.log(err))
    },[])

    const handleDelete = (uid)=>{
        axios.delete("http://localhost:5000/expanses/" + uid)
        .then(axios.get("http://localhost:5000/expanses").then(res=>setData(res.data)))
        
    }

    const totalExpance = ()=>{
        const sum =  data.map((p)=>p.reduce((sum,acc)=>(sum + acc.amount) ,0))
        return sum
    } 
    
  return (
    <>
    <div>
        <h2>Expance Manager</h2>
        
    </div>
    <div>
        <button><Link to="/create">Add</Link></button>
      <table>
        <thead><tr>
            <td>Title</td>
            <td>Amount</td>
            <td>Category</td>
            <td>Date</td>
            <td>Actions</td>
            </tr>
        </thead>
        <tbody>
            {data.map((d,i)=>(
            <tr key={i}>
                <td>{d.title}</td>
                <td>{d.amount}</td>
                <td>{d.category}</td>
                <td>{d.date}</td>
                <td>{
                    <button><Link to="/edit/${d.id}">Edit</Link></button>
                    
                    }</td>
                    <td><button onClick={()=>handleDelete(d.id)}>Delete</button></td>
            </tr>
            ))
            }  
            <tr>
                <td>Total Expance: {totalExpance() }</td>
                    </tr>     

        </tbody>
      </table>
      </div>
    </>
  );
}

export default Home;