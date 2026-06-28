function PizzaCard({pizza,addCart}){


return(

<div className="pizza-card">


<img src={pizza.image}/>


<h2>
{pizza.name}
</h2>


<span 
className={pizza.category==="Veg" ? "veg" : "nonveg"}
>

{pizza.category}

</span>



<p>
₹{pizza.price}
</p>



<button

onClick={()=>addCart(pizza)}

>

Add To Cart

</button>


</div>

)

}


export default PizzaCard;