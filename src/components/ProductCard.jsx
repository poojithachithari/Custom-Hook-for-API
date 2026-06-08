import React from 'react'
import '../styles/ProductCard.css';
const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img className="product-image" src={product.images[0]} alt={product.title} />  
      <div className="product-info">
        <p className='Product-price'>${product.price.toFixed(2)}</p>
        <h3 className='Product-title'>{product.title}</h3>
      </div>
    </div>
  )
}

export default ProductCard
