// import { useState,useEffect } from "react";
// import { Link } from "react-router-dom";

// function Exchange(){
//    let [users,Setusers]=useState([]);
//    const fetchUsers = () => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((response) => response.json())
//       .then((data) => Setusers(data))
//       .catch((err) => console.log(err));
//   };
//     useEffect(()=>{
//     fetchUsers();
//       },[]);
      
//       return(
//       <>
//       <div className="secontainer">
//         <p>Get latest</p>
//         <p>Migrate</p>
//         <Link to='/Queue' className="link">Task</Link>
//         <p>Create user</p>
//         <p onClick={fetchUsers}>Refresh</p>
//     </div>
//           {users.length > 0 ? (
//           users.map((user) => (
//      <div className="total" key={user.id}>
      
//     <p className="username">
//       <input type="checkbox" className="checkbox"/>
//       User name: {user.name}</p>
    
//     <p className="email">Email: {user.email}</p>
//   </div>
//           ))
//         ) : (
//           <p>Loading...</p>
//         )}
//         </>
//     )
// }
// export default Exchange
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

function Exchange() {
  let [users, setUsers] = useState([]);
  let [selected, setSelected] = useState([]);
  let [inProgress, setInProgress] = useState([]);

  const fetchUsers = () => {
    fetch("http://localhost:3000/api/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log(err));
  };
  useEffect(() => {
    fetchUsers();
  }, []);
  const toggleSelect = (id) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };
  const migrateUsers = () => {
    const moving = users.filter((u) => selected.includes(u.id));
    setUsers(users.filter((u) => !selected.includes(u.id)));
    setInProgress([...inProgress, ...moving]);
    setSelected([]);
  };
  return (
    <>
      <div className="secontainer">
        <p>Get latest</p>
        <Link className="link" onClick={migrateUsers}>Migrate</Link>
        <Link to="/Queue" className="link">
          Task
        </Link>
        <p>Create user</p>
        <p onClick={fetchUsers}>Refresh</p>
      </div>
      <div className="flex gap-10 p-4">
        <div className="w-1/2">
          <AnimatePresence>
            {users.length > 0 ? (
              users.map((user) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, x: 900 }}
                  animate={{ opacity: 1, x:0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5 }}
                  className="total">
                  <p className="username">
                    <input
                      type="checkbox"
                      checked={selected.includes(user.id)}
                      onChange={() => toggleSelect(user.id)}
                    />
                    User name: {user.displayName}
                  </p>
                  <p className="email">Email: {user.mail}</p>
                </motion.div>
              ))
            ) : (
              <p>Loading...</p>
            )}
          </AnimatePresence>
        </div>
        {/* <div className="w-1/2">
          <h2 className="font-bold mb-2">In Progress</h2>
          <AnimatePresence>
            {inProgress.map((user) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="total bg-yellow-100"
              >
                ⏳ {user.name}
              </motion.div>
            ))}
          </AnimatePresence>
        </div> */}
      </div>
    </>
  );
}
export default Exchange;