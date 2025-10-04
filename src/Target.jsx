import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Target() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const sourceUser = location.state?.sourceUser; // source user from Mapping

  const [targetUsers, setTargetUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/target")
      .then((Response) => Response.json())
      .then((data) => setTargetUsers(data))
      .catch((err) => console.log(err));
  }, []);

  const handleSelectTarget = (targetUser) => {
    // Navigate back to Mapping page with mapping info
    navigate("/Mapping", { state: { sourceUser, targetUser } });
  };

  return (
    <>
      <h3>Pick a Target User for {sourceUser?.displayName}</h3>
      {targetUsers.length > 0 ? (
        targetUsers.map((tuser) => (
          <div
            className="total"
            key={tuser.id}
            onClick={() => handleSelectTarget(tuser)}
          >
            <p className="username">Target: {tuser.displayName}</p>
            <p className="email">Email: {tuser.mail}</p>
          </div>
        ))
      ) : (
        <p className="Loading">Loading...</p>
      )}
    </>
  );
}

export default Target;
