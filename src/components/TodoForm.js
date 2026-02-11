import React, { useState } from 'react'

export default function TodoForm({addTodo}) {

    let [title,setTtile] = useState('');

    let handleSubmit = (e) => {
        e.preventDefault();
        let todo = {
            id:Math.random(),
            title,
            completed:false
        }
    //  add todo
    addTodo(todo);
    // clear todo
    setTtile('');
        
    }

    return (
        <form action="#" onSubmit={handleSubmit}>
            <input
            type="text"
            className="todo-input"
            placeholder="What do you need to do?"
            onChange={e=>setTtile(e.target.value)}
            value={title}
            />
        </form>
    )
}