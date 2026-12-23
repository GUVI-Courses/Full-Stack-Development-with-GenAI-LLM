import React from 'react'

interface DashboardLayoutProps {
    children: React.ReactNode
}

const DashboardLayout = ({
    children
}: DashboardLayoutProps) => {
  return (
    <div className='dashboard'>
        {children}
    </div>
  )
}

export default DashboardLayout