import {BrowserRouter,Routes,Route,Link} from"react-router-dom";
import Home from"./Home";
import Login from"./Login";
import Register from "./Register";
import Cart from"./Cart";
function App(){
return(
<BrowserRouter>
<div style={{padding:"20px"}}>
<h1>E-CommerceApplication</h1>
<nav>
<Link to="/">Home</Link>|{""}
<Link to="/login">Login</Link>|{""}
<Link to="/register">Register</Link>|{""}
<Link to="/cart">Cart</Link>
</nav>
<hr/>
<Routes>
<Route path="/"element={<Home/>}/>
<Route path="/login"element={<Login/>}/>
<Route path="/register"element={<Register/>}/>
<Route path="/cart"element={<Cart/>}/>
</Routes>
</div>
</BrowserRouter>
);
}
export default App;
