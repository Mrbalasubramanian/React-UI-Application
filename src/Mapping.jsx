import { useEffect, useState } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import './Mapping.css';

function Mapping() {
  const navigate = useNavigate();
  const location =useLocation();
  const targetuser=location.state?.targetUser;
  let [users, setUsers] = useState([]);
  let [mappings, setMappings] = useState({}); // { sourceId: targetUser }

useEffect(() => {
  fetch('http://localhost:3000/api/users')
    .then((response) => response.json())
    .then((data) => {
      console.log("Fetched users:", data); // <- Check console
      setUsers(data);
    })
    .catch((err) => console.log(err));
}, []);
console.log(targetuser);
  return (
    <>
      <div className="secontainer">
        <p>Refresh</p>
        <p>Automap</p>
      </div>

      {users.length > 0 ? (
        users.map((user) => (
          <div
            className="total"
            key={user.id}
            onClick={() => navigate(`/Target/${user.id}`, { state: { sourceUser: user } })}
          >
            <p className="username">Source: {user.displayName}</p>
            <p className="email">Email: {user.mail || user.userPrincipalName}</p>
          
            {targetuser && (
              // <p className="mapped">➡ Target: {mappings[user.id].name}</p>
               <p className="temail">Target Email: {targetuser.mail}</p>
            )}
          </div>
        ))
      ) : (
        <p className="Loading">Loading...</p>
      )}
    </>
  );
}

export default Mapping;
