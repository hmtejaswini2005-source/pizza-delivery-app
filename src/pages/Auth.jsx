import {useState} from "react";
import {useNavigate} from "react-router-dom";


function Auth(){


const [login,setLogin]=useState(true);

const [email,setEmail]=useState("");

const [password,setPassword]=useState("");

const navigate=useNavigate();



function handleSubmit(){


localStorage.setItem(

"user",

JSON.stringify({

email,
password

})

);


alert(

login ?

"Login Successful"

:

"Registration Successful"

);


navigate("/");


}



return(

<div className="auth">


<h1>

{login ? "Login" : "Register"}

</h1>



<input

placeholder="Email"

onChange={(e)=>setEmail(e.target.value)}

/>



<input

type="password"

placeholder="Password"

onChange={(e)=>setPassword(e.target.value)}

/>



<button onClick={handleSubmit}>

{login ? "Login" : "Create Account"}

</button>



<p

onClick={()=>setLogin(!login)}

className="switch"

>


{

login ?

"New user? Register"

:

"Already have account? Login"

}


</p>


</div>

)


}


export default Auth;