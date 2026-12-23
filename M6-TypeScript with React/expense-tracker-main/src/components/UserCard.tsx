import React from 'react'
import type { UserCardProps } from './interfaces'

const UserCard = ({
  user
}: UserCardProps) => {
  return (
    <section>

        <p>{user.name}</p>

        <p>{user.email}</p>

        <p>
            {user.address.city}, {" "}
            {user.address.state}
        </p>

        <p>{user.address.country}</p>

        <p>
          {user.premium ? "Premium" : "Free"}
        </p>
    </section>
  )
}

export default UserCard