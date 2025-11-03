import React from 'react';

function Create() {
  return (
    <>
    <div>
        <h2>Create New Expance</h2>
    </div>
    <div>
      <form >
        <label htmlFor="#">Enter Title</label>
        <input type="text" name='title' placeholder='Enter title '/>

        <label htmlFor="#">Enter Amount</label>
        <input type="number" name='amount' placeholder='Enter amount '/>

        <label htmlFor="#">Enter category</label>
        <input type="text" name='category' placeholder='Enter category '/>

        <label htmlFor="#">Enter date of Expance</label>
        <input type="date" name='date' placeholder='Enter date '/>

        <button onClick={handleSubmit}>Submit</button>

      </form>
      </div>
    </>
  );
}

export default Create;