import React from "react"

interface DashboardWidgetProps {
  title: string
  children: React.ReactNode
}

const DashboardWidget = ({
  title,
  children,
}: DashboardWidgetProps) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "20px",
      }}
    >
      <h3>{title}</h3>

      {children}
    </div>
  )
}

export default DashboardWidget