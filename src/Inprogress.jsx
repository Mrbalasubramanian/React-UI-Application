import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import './Navbar.css';
function Inprogress() {
  const [tasks, setTasks] = useState([]);
  const [selectedId, setSelectedId] = useState(null); 
  useEffect(() => {
    fetch("http://localhost:3000/api/users")
      .then((response) => response.json())
      .then((data) => setTasks(data))
      .catch((err) => console.log(err));
  }, []);  

  return (
    <>
      <div className="secontainer">
        <p>Queue</p>
        <p>Inprogress</p>
        <p>Completed</p>
      </div>
      {tasks.length > 0 ? (
        tasks.map((task) => (
          <motion.div 
            className='total'  
            key={task.id}
            whileHover={{ scale: 0.95 }}
            transition={{ duration: 0.5 }}
            layout
            onClick={() => 
              setSelectedId(selectedId === task.id ? null : task.id) 
            }
          >
            <p className='username'>{task.displayName}</p>

            {selectedId === task.id && ( 
              <motion.div
                style={{ width: '600px'}}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
             <p>UserName: {task.userPrincipalName}</p>
             <p>Task Id: {task.id}</p>
             <p>UnSupported: 0 </p>
             <p>Total Count: 0</p>
              </motion.div>
            )}
          </motion.div>
        ))
      ) : (
        <div>Loading...</div>
      )}
    </>
  );
}
export default Inprogress;