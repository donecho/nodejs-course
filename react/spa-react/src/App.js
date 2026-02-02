import './App.css';
import {useState} from 'react'

function App() {

  //  let name = "Zin Phyo Thant";
  let [name,setName] = useState('Zin Phyo Thant');
  let [posts,setPosts] = useState([
    {
      id : 1,
      title : 'First post'
    },
     {
      id : 2,
      title : 'Second post'
    },
     {
      id : 3,
      title : 'Third post'
    }
  ]);
  console.log(posts);
  

   let changeName = () =>{
    setName('Aung Aung')
    console.log(name);
   }

   let deletePost = (id) =>{
    setPosts((prevState=> prevState.filter(post=>post.id !== id)))
   }

  return (
    <div className='app'>
      <h1>Hello {name}</h1>
      <button onClick={changeName}>Change Name</button>

      <h1>Posts</h1>
      <ul>
       {!!posts.length && posts.map((post)=>(
        <li key={post.id}>
          {post.title}
          <button onClick={()=>deletePost(post.id)}>Delete</button>
       </li>
       ))}
       {!posts.length && <p>No Posts Available</p>}
      </ul>
    </div>
  );
}

export default App;