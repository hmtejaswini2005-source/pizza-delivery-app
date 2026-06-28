function Orders(){


const orders=

JSON.parse(localStorage.getItem("orders")) || [];



return(

<div className="cart-page">


<h1>
📦 Order History
</h1>


{

orders.map((item,index)=>(

<div className="cart-card" key={index}>


<h3>
{item.name}
</h3>


<p>
₹{item.price}
</p>


</div>


))

}


</div>

)

}


export default Orders;