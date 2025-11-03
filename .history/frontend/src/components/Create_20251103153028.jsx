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

        <input type="number" name='amount' placeholder='Enter amount '/>

        <input type="text" name='category' placeholder='Enter category '/>

        <input type="date" name='date' placeholder='Enter date '/>

      </form>
      </div>
    </>
  );
}

export default Create;