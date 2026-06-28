import {useState} from "react";
import {useNavigate} from "react-router-dom";


function Checkout({cart}){


const [order,setOrder]=useState(false);

const navigate=useNavigate();



function placeOrder(){


localStorage.setItem(

"orders",

JSON.stringify(cart)

);


setOrder(true);


}



if(order){

return(

<div className="success">


<h1>
🎉 Order Confirmed!
</h1>


<p>
Your pizza is on the way 🍕
</p>


<button

onClick={()=>navigate("/orders")}

>

View Orders

</button>


</div>

)

}



return(

<div className="checkout-page">


<h1>
Checkout 🛵
</h1>


<h2>
Items: {cart.length}
</h2>



<button

className="order"

onClick={placeOrder}

>

Confirm Order

</button>


</div>

)


}


export default Checkout;