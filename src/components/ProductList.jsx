import React from 'react';
import useFetch from '../hooks/useFetch';
import ProductCard from './ProductCard';
const ProductList = () => {
    const {data, loading , error} = useFetch("https://api.escuelajs.co/api/v1/products")
    console.log(data)
    
  return (
    <div className='product-list'>
      {loading ? (<p className='loading'>Loading....</p>): error ? (<p className='error'>Error: {error.message}</p>): 
      (
        data.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))

      )}
    </div>
  )
}

export default ProductList


