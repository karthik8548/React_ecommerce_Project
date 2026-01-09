import React, { useState } from 'react'
import '../../assets/Styles/addproduct.css'
import axios from 'axios'
const AddProducts = () => {
    let [newproduct, setNewproduct] = useState({
        title: "",
        price: "",
        image: "",
        category: "",
        description: "",
        rating: {
            rate: "",
            count: ""

        }})

    let handleChange = (e) => {
        setNewproduct({ ...newproduct, [e.target.name]: e.target.value })
    }

    let handleRating=(e)=>{
        setNewproduct({...newproduct,
             rating:
             {...newproduct.rating,[e.target.name]:e.target.value

             }})
    }

    let handleSubmit = async(e) => {
        e.preventDefault()
        // await axios.post('http://localhost:4000/products',newproduct)
        console.log(newproduct);
        alert('New Product is Added')
        setNewproduct({
        title: "",
        price: "",
        image: "",
        category: "",
        description: "",
        rating: {
            rate: "",
            count: ""

        }})

    }
    return (
        <>
            <div className="addproducts">
                <div className="form-box">
                    <h1>Add Product</h1>
                    <form onSubmit={handleSubmit}>
                        <input type="text" placeholder='Enter Title' name='title' value={newproduct.title} onChange={handleChange} />
                        <input type="text" placeholder='Enter Price' name='price' value={newproduct.price} onChange={handleChange} />
                        <textarea name="description" id="" placeholder='Description'value={newproduct.description} onChange={handleChange} />
                        <select name="category"  onChange={handleChange} id="">
                            <option value="">---select---</option>
                            <option name='category' value="shoes">shoes</option>
                            <option name='category' value="hoodie">hoodie</option>
                            <option name='category' value="sweatshirt">sweatshirt</option>
                            <option name='category' value="jacket">jacket</option>
                        </select>
                        <input type="text" placeholder='Enter Image URL' name='image' value={newproduct.image} onChange={handleChange} />
                        <input type="text" placeholder='Enter Rating 0-5' name='rate' value={newproduct.rating.rate} onChange={handleRating} />
                        <input type="text" placeholder='Enter Count' name='count' value={newproduct.rating.count} onChange={handleRating} />
                        <button>Submit</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default AddProducts