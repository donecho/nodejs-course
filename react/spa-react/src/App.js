import './App.css';
import {useState} from 'react'
import Navbar from './components/Navbar/index.js'; 
import PostsList from './components/PostsList/index.js';
import PostForm from './components/PostFrom/index.js';
import Modal from './components/Modal/index.js';

function App() {
  let [showModal, setShowModal] = useState(false);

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

  return (
    <>
      <Navbar setShowModal={setShowModal}/>
      <PostsList posts={posts}/>
      {/* <Modal>
           <h1>Zoom class is available now.</h1>
            <p>feel free to <a href="">join</a> here</p>
        </Modal> */}
       {showModal && <Modal danger setShowModal={setShowModal}>
         <PostForm/>
        </Modal>}   
    </>
  )
}
export default App;

  
