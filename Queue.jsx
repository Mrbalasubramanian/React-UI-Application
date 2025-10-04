import React from 'react'
import { Link } from 'react-router-dom'

function Queue() {
  return (
    <>
    <div className="secontainer">
        <p>Queue</p>
        <Link to='/Inprogress'className="link">Inprogress</Link>
        <p>Completed</p>
    </div>
    </>
  )
}
export default Queue