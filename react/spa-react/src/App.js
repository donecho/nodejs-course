import './App.css';

function App() {

   let name = "Zin Phyo Thant";
   let changeName = ()=>{
    name = "Aung Aung";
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
