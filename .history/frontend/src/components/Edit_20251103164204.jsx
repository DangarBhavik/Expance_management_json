import React from 'react';

function Edit() {

    const [data , setData] = useState([]);
    const [values , setValues] = useState([]);
    useEffect(()=>{
        axios.get("http://localhost:5000/expanses")
        .then(res=>setData(res.data))
        .catch((err)=>console.log(err))
    },[])


  return (
    <>
    <h2>Edit Expance</h2>
      <div>
      <form onSubmit={handleSubmit}>
        <label htmlFor="#">Enter Title</label>
        <input type="text" name='title' placeholder='Enter title ' onChange={(e)=> setData(e.target.value)}/>

        <label htmlFor="#">Enter Amount</label>
        <input type="number" name='amount' placeholder='Enter amount ' onChange={(e)=> setData(e.target.value)}/>

        <label htmlFor="#">Enter category</label>
        <input type="text" name='category' placeholder='Enter category ' onChange={(e)=> setData(e.target.value)}/>

        <label htmlFor="#">Enter date of Expance</label>
        <input type="number" name='date' placeholder='Enter date ' onChange={(e)=> setData(e.target.value)}/>

        <button type='submit'>Submit</button>

      </form>
      </div>
    </>
  );
}

export default Edit;