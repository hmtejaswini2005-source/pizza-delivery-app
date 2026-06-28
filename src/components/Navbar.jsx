import {Link} from "react-router-dom";


function Navbar({cartCount}){


return(

<nav>


<h2>🍕 PizzaHub</h2>


<div>


<Link to="/">
Home
</Link>


<Link to="/cart">

🛒 Cart ({cartCount})

</Link>


<Link to="/auth">
<button

onClick={()=>{

localStorage.removeItem("user");

alert("Logged out");

}}

>

Logout

</button>

Login

</Link>


</div>


</nav>

)

}


export default Navbar;