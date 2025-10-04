import { useState } from "react";
import { Link } from "react-router-dom";
function Notfount(){
    const[count,Setcount]=useState(0);
    function change(){
        Setcount(count+1);
        Setcount(count+1);
    }
    return(
        <>
        <h2>Page not fount</h2>
        <a className="btn btn-primary" href="/">Home</a>
        <Link className='btn btn-danger' to='/login'>Home</Link>
        <h3 className="m-5">{count}</h3>
        <button onClick={change}>up </button>
        </>
    );
}
export default Notfount 