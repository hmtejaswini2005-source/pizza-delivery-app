import {useState} from "react";

import {Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";

import PizzaCard from "./components/PizzaCard";

import pizzas from "./data/pizzas";

import Cart from "./pages/Cart";

import Checkout from "./pages/Checkout";
import Auth from "./pages/Auth";
import Footer from "./components/Footer";
import Orders from "./pages/Orders";


function App(){


const [cart,setCart]=useState(

JSON.parse(localStorage.getItem("cart")) || []

);



function addCart(pizza){


const updatedCart=[...cart,pizza];


setCart(updatedCart);


localStorage.setItem(

"cart",

JSON.stringify(updatedCart)

);


}



function updateCart(data){

setCart(data);

localStorage.setItem(

"cart",

JSON.stringify(data)

);

}



return(

<div>


<Navbar cartCount={cart.length}/>


<Routes>


<Route

path="/"

element={


<>


<h1 className="title">
🍕 Pizza Menu
</h1>


<div className="menu">


{

pizzas.map((pizza)=>(


<PizzaCard

key={pizza.id}

pizza={pizza}

addCart={addCart}

/>


))

}


</div>


</>


}

/>



<Route

path="/cart"

element={

<Cart

cart={cart}

setCart={updateCart}

/>

}

/>



<Route

path="/checkout"

element={

<Checkout cart={cart}/>

}

/>
<Route

path="/auth"

element={<Auth/>}

/>
<Route

path="/orders"

element={<Orders/>}

/>


</Routes>
<Footer/>


</div>

)

}


export default App;