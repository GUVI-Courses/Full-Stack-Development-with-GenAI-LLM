import React from 'react'

interface StatsGridProps{
    children: React.ReactNode
}

const StatsGrid = ({
    children
}: StatsGridProps) => {
  return (
    <div style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(220px,1fr))",
        gap: "20px"}}>
        {children}
    </div>
  )
}

export default StatsGrid