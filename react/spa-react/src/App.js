import './App.css';
import {useState} from 'react'

function App() {

  //  let name = "Zin Phyo Thant";
  let [name,setName] = useState('Zin Phyo Thant');

   let changeName = ()=>{
    setName('Aung Aung')
    console.log(name);
   }

  return (
    <div className='app'>
      <h1>Hello {name}</h1>
      <button onClick={changeName}>Change Name</button>
    </div>
  );
}

export default App;
