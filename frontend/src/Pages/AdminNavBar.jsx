import { Link } from "react-router-dom";
import style from'../style/navbar.module.css';
import {GiHamburgerMenu} from 'react-icons/gi'
import { useState } from "react";
function AdminNavBar(){
    const[open,setOpen] = useState(false);
    return(
        <div>
        <nav className={style.navbar}>
        <div className={style.logo}>MUHAMMAD UMAR STORE</div>
        <GiHamburgerMenu className={style.menuicon} onClick={() => setOpen(!open)} />
         <ul className={`${style.navlink} ${open ? style.active : ""}`}>
                <li><Link to='/adminhome'>Home</Link> </li>
                <li><Link to='/admin-edit-product'>Products</Link></li>
                <li><Link to='/adminaddproducts'>Add Products</Link></li>
                <li><Link to='/admincustomerorders'>Orders</Link></li>
                <li><Link to='/admin-get-sales'>Sales</Link></li>
                <li><Link to='/logout'>Logout</Link></li>
            </ul>
            </nav>
         </div>
        
        
    )
}

export default AdminNavBar;