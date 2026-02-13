import {Link} from "react-router-dom";

export default function Navbar() {
  return (
    <>
        <nav className="flex justify-between items-center p-5 bg-white">
            <div>
              <h1 className='font-bold text-2xl text-orange-400'>Recipicity</h1>
            </div>
            <ul className="flex space-x-10">
              <li> <Link to="/" className="hover:text-amber-500">Home</Link> </li>
              <li> <Link to="/about" className="hover:text-amber-500">About</Link> </li>
              <li> <Link to="/contact" className="hover:text-amber-500">Contact</Link> </li>
               <li> <Link to="/recipes/create" className="hover:text-amber-500">Create Recipe</Link> </li>
            </ul>
          </nav>
    </>
  )
}
