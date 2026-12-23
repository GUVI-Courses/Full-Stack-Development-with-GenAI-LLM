import React from 'react'

const UserDetails = ({
                      name,
                      role,
                      email,
                      location,
                      rating,
                      employment
}) => {
  return (
    <div className='profile-card'>

      <h2>{name}</h2>

      <p>{role}</p>

      <p>{email}</p>

      <p>{location}</p>

      <p>⭐️ {rating}</p>

      <p>💼 {employment}</p>

    </div>
  )
}

export default UserDetails