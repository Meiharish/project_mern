import './App.css'
/*import { useState,useEffect} from 'react'
function App() {
const [products,setproducts]=useState([])

useEffect(() => {
  
 fetch('http://localhost:3000/products')
  .then(response => response.json())
  .then(data => setproducts(data.products));

  
}, [])


  return (
   <>
    <h1>ecommerce</h1>
    {
      products.map((p)=>{
         return  <div key={p.id} >
               <img height={200}  width={200} src={p.image} alt="" />
               <p>{p.id}</p>
               <p>{p.title}</p>
         </div>
      })
    }
   </>
  )
}

export default App*/
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Header from './components/Header'
import About from './pages/About'
import Home from './pages/Home'
import Signup from './pages/signup'
import Products from './pages/Products'

function App() {

  return (
   <>
     <BrowserRouter>  
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/About' element={<About/>} />
        
        <Route path='/Signup' element={<Signup/>} />
        
        <Route path='/Products' element={<Products/>} />
      </Routes>
     </BrowserRouter>

   </>
  )
}


export default App