import React, { useEffect, useState } from 'react'

const UserDirectory = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
        .then((response) => response.json())
        .then((data) => {
            setUsers(data);
            setLoading(false)
        })

        .catch(() => {
            setError("Unable to fetch users.")
            setLoading(false)
        })
    }, []);

    if(loading){
        return <h2>Lodaing Users...</h2>
    }

    if(error){
        return <h2>{error}</h2>
    }

  return (
    <div>
        <h2>User Directory</h2>
        {
            users.map((user) => (
                <div key={user.id} className='user-card'>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                    <p>{user.phone}</p>
                </div>
            ))
        }
    </div>
  )
}

export default UserDirectory