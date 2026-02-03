import './App.css';
import {useState} from 'react'
import Navbar from './components/Navbar/index.js'; 
import PostsList from './components/PostsList/index.js';
import PostForm from './components/PostForm/index.js';
import Modal from './components/Modal/index.js';

function App() {
  let [showModal, setShowModal] = useState(false);

  //  let name = "Zin Phyo Thant";
  let [name,setName] = useState('Zin Phyo Thant');
  let [posts,setPosts] = useState([
    {
      id : 1,
      title : 'First post',
      status:"dropped"
    },
     {
      id : 2,
      title : 'Second post',
      status:"upcoming"
    }
  ]);

  let addPost =(post)=>{
    setPosts((prevState=>[...prevState,post]))
    setShowModal(false);
  }

  return (
    <>
      <Navbar setShowModal={setShowModal}/>
      <PostsList posts={posts}/>
      {/* <Modal>
           <h1>Zoom class is available now.</h1>
            <p>feel free to <a href="">join</a> here</p>
        </Modal> */}
       {showModal && <Modal danger setShowModal={setShowModal}>
         <PostForm addPost ={addPost}/>
        </Modal>}   
    </>
  )
}
export default App;

  
