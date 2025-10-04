import { useState } from "react";

function Login(){
    const [val1,setval1]=useState("");
    const [val2,setval2]=useState("");
    const [same,setsame]=useState(false);
    function Box1(event){
        setval1(event.target.value);
    }
    function Box2(event){
        setval2(event.target.value);
         if(val1==event.target.value){
            console.log("same");
            setsame(true)
        }
        else{
            console.log("Not same");
            setsame(false);
        }
    }
    return(
<form >
  <div classNameName="mb-3">
    <label  className="form-label">Email address</label>
    <input type="email" className="form-control" />
  </div>
  
  <div className="mb-3">
    <label  className="form-label">Password</label>
    <input type="password" className="form-control"  onChange={Box1} />
  </div>
  <div className="mb-3">
    <label  className="form-label">Re-Password</label>
    <input type="password" className="form-control"  onChange={Box2} />
  </div>

  <div className="mb-3 form-check">
    <input type="checkbox"  className="form-check-input" />
    <label className="form-check-label" >Check me out</label>
  </div>
  {same&&<p>Password is same</p>}
  {!same&&<p>Password isn't same</p>}
  <button type="submit" className="btn btn-primary" >Submit</button>
</form>  
    );
}
export default Login