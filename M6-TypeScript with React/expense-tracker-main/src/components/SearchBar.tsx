import React, { type ChangeEvent } from 'react'
import type { SearchBarProps } from './interfaces'

const SearchBar = ({
    value,
    onSearch
}: SearchBarProps) => {

    const handleChange = (
        event: ChangeEvent<HTMLInputElement>
    ) => {
        onSearch(event.target.value)
    }

  return (
    <input 
        type="text" 
        value={value}
        placeholder='Search transactions...'
        onChange={handleChange}
    />
  )
}

export default SearchBar