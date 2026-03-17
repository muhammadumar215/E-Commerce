import { Link } from "react-router-dom";
import style from'../style/navbar.module.css';
function NavBar(){
    return(
        <nav className={style.navbar}>
        <div className={style.logo}>MUHAMMAD UMAR STORE</div>
            <ul className={style.navlink}>
                <li><Link to='/home'>Home</Link> </li>
                <li><Link to='/'>Products</Link></li>
                <li><Link to='/cart'>Cart</Link></li>
                <li><Link to='/orderHistory'>Orders</Link></li>
                <li><Link to='/logout'>Logout</Link></li>
            </ul>
            </nav>
        
        
    )
}

export default NavBar;





 
