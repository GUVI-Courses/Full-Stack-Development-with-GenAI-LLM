import React, { useState } from 'react'

const DynamicProfile = () => {

    const [name, setName] = useState("John Doe");
    const [status, setStatus] = useState("Online");
    const [image, setImage] = useState("https://picsum.photos/200");
    const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "profile-card dark" : "profile-card"}>

        <img src={image} alt="Profile" />
        <h2>{name}</h2>
        <p>Frontend Developer</p>
        <p>Status: {status}</p>
        <div className='buttons'>
            <button onClick={() => setName("Sarah Wilson")}>Change Name</button>
            <button onClick={() => setStatus(status === "Online" ? "Offline" : "Online")}>
                Go Offline
            </button>
            <button onClick={() => setImage("https://picsum.photos/201")}>Change Image</button>
            <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>
        </div>


    </div>
  )
}

export default DynamicProfile