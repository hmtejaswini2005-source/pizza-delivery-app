import {Link} from "react-router-dom";


function Cart({cart,setCart}){


function removeItem(index){

let newCart=[...cart];

newCart.splice(index,1);

setCart(newCart);

}



let total=cart.reduce(

(sum,item)=>sum+item.price,

0

);



return(

<div className="cart-page">


<h1>🛒 Your Cart</h1>


{

cart.length===0 ?

<h2>No items added</h2>


:

cart.map((item,index)=>(


<div className="cart-card" key={index}>


<h3>
{item.name}
</h3>


<p>
₹{item.price}
</p>


<button

onClick={()=>removeItem(index)}

>

Remove

</button>


</div>


))

}



<h2>
Total Amount: ₹{total}
</h2>



<Link to="/checkout">

<button className="order">

Proceed Checkout

</button>

</Link>



</div>

)


}


export default Cart;