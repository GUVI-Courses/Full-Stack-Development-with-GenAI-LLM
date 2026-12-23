import React from 'react'
import DashboardTitle from './DashboardTitle'

interface SectionProps{
    title: string
    children: React.ReactNode
}

const Section = ({
    title,
    children
}: SectionProps) => {
  return (
    <section className='section'>
        <DashboardTitle
          title={title}
        />
        {children}
    </section>
  )
}

export default Section