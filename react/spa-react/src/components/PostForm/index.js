import React, { useState } from 'react'
import './index.css';
import { values } from 'lodash';
export default function Index({addPost}) {

    let [title,setTitle] = useState("");

    // let onChangeHandler =(e) =>{
    //     setTitle(e.target.value);
    // }

    let resetForm = () =>{
        setTitle('');
        console.log('updated successfully');   
    }

    let upload_post =(e) =>{
        e.preventDefault()
        // console.log("Hit");

        let post = {
            id:Math.floor(Math.random()*10000),
            title:title
        }
        resetForm();
        addPost(post);
    }

  return (
   <form className='post-form' onSubmit={upload_post}>
    <h1>Create Post</h1>
    <div className="form-control">
        <label htmlFor="">Title</label>
        <input type="text" onChange={(e) => setTitle(e.target.value)} value = {title}/>
    </div>
    <div className="form-control">
        <button type='submit'>Post Now</button>
    </div>
   </form>
  )
}
