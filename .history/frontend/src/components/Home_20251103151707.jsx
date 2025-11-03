import React, { useEffect , useState } from 'react';
import axios from "axios";
function Home() {

    const [data , setData] = useState([]);

    useEffect(()=>{
        axios.get("http://localhost:5000/expanses")
        .then(res=>setData(res.data))
        .catch((err)=>console.log(err))
    })
    
  return (
    <>
      <table>
        <thead>
            <td>Title</td>
            <td>Amount</td>
            <td>Category</td>
            <td>Date</td>
        </thead>
        <tbody>
            <ul>
                <li>{data.title}</li>
            </ul>

        </tbody>
      </table>
    </>
  );
}

export default Home;