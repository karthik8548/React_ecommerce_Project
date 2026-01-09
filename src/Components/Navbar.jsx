import React from 'react'
import { NavLink } from 'react-router-dom'
import '../assets/Styles/navbar.css'
import HomeFilledIcon from '@mui/icons-material/HomeFilled';
import InventoryIcon from '@mui/icons-material/Inventory';
import StoreIcon from '@mui/icons-material/Store';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import PermContactCalendarIcon from '@mui/icons-material/PermContactCalendar';


const Navbar = () => {
  return (
    <>
    <div className="navbar">
        <ul>
            <li><NavLink to='/'>HOME<HomeFilledIcon style={{marginLeft:'5px'}}/></NavLink></li>
            <li><NavLink to='/products'>PRODUCTS <InventoryIcon style={{marginLeft:'5px'}}/></NavLink></li>
            <li><NavLink to='/addproduct'>ADD PRODUCTS <StoreIcon style={{marginLeft:'5px'}}/> </NavLink></li>
            <li><NavLink>CART ITEMS <ShoppingCartIcon style={{marginLeft:'5px'}}/></NavLink></li>
            <li><NavLink>CONTACT <PermContactCalendarIcon style={{marginLeft:'5px'}}/></NavLink></li>
        </ul>
    </div>
    </>
  )
}

export default Navbar