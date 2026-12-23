import React from 'react'

interface DashboardTitleProps{
    title: string
}

const DashboardTitle = ({
    title
}: DashboardTitleProps) => {
  return (
    <h2>{title}</h2>
  )
}

export default DashboardTitle