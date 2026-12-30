import React from 'react'

function Employee() {

    let id = 1;
    let name = "Dara";
    let gender = "Male";
    let Position = "IT";
    let email = "Dara007@gmail.com";

  return (
    <div>

        <h1>Hello from {name}</h1>
        <p>ID : {id}</p>
        <p>Gender : {gender}</p>
        <p>Email : {email}</p>
        <p>Position : {Position}</p>
      
    </div>
  )
}

export default Employee
