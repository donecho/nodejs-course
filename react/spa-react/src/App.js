import './App.css';
import Image from './assets/image.png';

function App() {

   let name = "Zin Phyo Thant";

  return (
    <div>
      <h1>Hello {name}</h1>

      {/* 1st way -public folder way */}
      {/* absolute path */}
      {/* <img src="http://localhost:3000/image.png" alt="" /> */}
      {/* Relative Path */}
      {/* <img src="/image.png" alt="" /> */}

      {/* 2nd import way */}
      <img src={Image} alt="" />
    </div>
  );
}

export default App;
