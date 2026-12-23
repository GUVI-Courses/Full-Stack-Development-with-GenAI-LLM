import React from "react"

interface EmptyStateProps {
  message: string
}

const EmptyState = ({
  message,
}: EmptyStateProps) => {
  return (
    <div
      style={{
        padding: "32px",
        textAlign: "center",
      }}
    >
      <h3>No Data</h3>

      <p>{message}</p>
    </div>
  )
}

export default EmptyState