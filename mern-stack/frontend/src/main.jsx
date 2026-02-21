import { StrictMode } from 'react'
import ReactDOM from "react-dom/client";
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import Home from './pages/Home.jsx';
import About from "./pages/About.jsx";
import Contact from './pages/Contact.jsx';
import RecipeForm from './pages/RecipeForm.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element:<App/>,
    children:[
      {
        path:"/", //http://127.0.0.1:5173/
        element:<Home/>
      },
       {
        path:"/about", 
        element:<About/>
      },
      {
        path:"/contact", 
        element:<Contact/>
      },
       {
        path:"/recipes/create", 
        element:<RecipeForm/>
      },
       {
        path:"/recipes/edit/:id", 
        element:<RecipeForm/>
      }

    ]
  },
]);

ReactDOM.createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
