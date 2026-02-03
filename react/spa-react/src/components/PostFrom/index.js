import React, { useState } from 'react'
import './index.css';
import { values } from 'lodash';
export default function Index() {

    let [title,setTitle] = useState("");

    // let onChangeHandler =(e) =>{
    //     setTitle(e.target.value);
    // }

    let resetForm = () =>{
        setTitle('');
        console.log('updated successfully');
        
    }

  return (
   <form className='post-form'>
    <h1>Create Post</h1>
    <div className="form-control">
        <label htmlFor="">Title</label>
        <input type="text" onChange={(e) => setTitle(e.target.value)} value = {title}/>
    </div>
    <button type="button" onClick={resetForm}>rest form</button>
    <div className="form-control">
        <button>Post Now</button>
    </div>
   </form>
  )
}
