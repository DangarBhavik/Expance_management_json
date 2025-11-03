import React, { useEffect , useState } from 'react';
import axios from "axios";
function Home() {

    const [data , setData] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/expanses")
        .then(res=>console.log(res.data))
        .catch((err)=>console.log(err))
    })
    
  return (
    <>
      <table>
        <thead><tr>
            <td>Title</td>
            <td>Amount</td>
            <td>Category</td>
            <td>Date</td>
            </tr>
        </thead>
        <tbody>
            {data.map((d,i)=>(
            <tr>
                <td>{data.title}</td>
                <td>{data.amount}</td>
                <td>{data.category}</td>
                <td>{data.date}</td>
            </tr>
            ))
            }       

        </tbody>
      </table>
    </>
  );
}

export default Home;