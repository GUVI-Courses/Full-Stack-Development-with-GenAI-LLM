import React from 'react'

interface DashboardProps{
    children: React.ReactNode
}

const Dashboard = ({
    children
}: DashboardProps) => {
  return (
    <main>
        {children}
    </main>
  )
}

export default Dashboard