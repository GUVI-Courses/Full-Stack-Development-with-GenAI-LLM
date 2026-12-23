import React from 'react'
import type { HeaderProps } from './interfaces'

const Header = ({
    title,
    subtitle
}: HeaderProps) => {
  return (
    <header>
        <h1>{title}</h1>

        <p>{subtitle}</p>
    </header>
  )
}

export default Header