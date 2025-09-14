
import { useState } from 'react'
import './App.css'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  
  const [products, setProducts] = useState([])
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() =>{
    (async () => {
      try {
        setError(false);
        setLoading(true);        // 
        const res = await axios.get('/api/product?search='+search);
        console.log(res.data);
        setProducts(res.data);
        setLoading(false);
      } catch (error) {
        if(axios.isCancel(error)){
          console.log('Request cancelled ',error.message);
          return;
        }
        setError(true);
        setLoading(false);

      }   
    })()
  },[search]);

  // const {products, error, loading } = customReactQuery('/api/product');
  if(error) return <h1>Something Went Wrong.</h1>
  if(loading) return <h1>Loading....</h1>

  return (
   <>

    <h1>API- Handle Using React</h1>

    <input type="text" placeholder="Search" value={search} 
    onChange={(e) => setSearch(e.target.value)} />
    <h3>Numbers of Products are : {products.length}</h3>
    <h3>The Product Are : {products.map(product => <div key={product.id}>{product.name}</div>)}</h3>
   </>
  )
}

export default App

const customReactQuery = (urlPath) => {

  
  return {
    products,
    error,
    loading
  }
} 