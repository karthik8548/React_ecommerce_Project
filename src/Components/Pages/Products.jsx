import React, { useEffect, useState } from 'react'
import axios from 'axios'
import '../../assets/Styles/products.css'
import StarRateIcon from '@mui/icons-material/StarRate';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const Products = () => {
  let [products, setProducts] = useState([])
  let fetchApi = async () => {
    let response = await axios.get('http://localhost:4000/products')
    setProducts(response.data);
  }
  useEffect(() => {
    fetchApi()
  }, [])

  let [category, setCategory] = useState('all')
  let handleCategoryChange = (e) => {
    setCategory(e.target.value)  
  }
  
  const displayedCategory = category==='all' ? products : products.filter(elem => elem.category === category)
  console.log(displayedCategory);

  return (
    <>
      <div className="products">
        <select value={category} onChange={handleCategoryChange}>
          <option value="all">All</option>
          <option value="hoodie">Hoddie</option>
          <option value="sweatshirt">Sweatshirt</option>
          <option value="jacket">Jacket</option>
          <option value="shoes">Shoes</option>
        </select>
        <div className="box">
          {displayedCategory.map((elem, index) => {
            let { title, price, description, category, image, rating,id} = elem
            return (
              <div className="card" key={index}>
                <p>{category}</p>
                <img src={image} alt="" />
                <h2>{title}</h2>
                <div className="desc">{description}</div>
                <div className="flex">
                  <div className="price">$ {price}</div>
                  <div className="rate">
                    <div className="rate-number">{rating.rate}</div>
                    <div className="rate-star"><StarRateIcon/></div>
                  </div>
                  <div className="button">
                    <div className="cart">Add to Cart</div>
                    <div className="cart-img"><ShoppingCartIcon/></div>
                  </div>
                </div>
                
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

export default Products