import React, { useState } from 'react'

const UserDashboard = () => {

    const [likes, setLikes] = useState(0);
    const [views, setViews] = useState(100);
    const [online, setOnline] = useState(true);
    const [visible, setVisible] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "profile-card dark" : "profile-card"}>
        {
            visible && (
                <>
                    <img src="https://picsum.photos/200" alt="Profile" />
                    <h2>John Doe</h2>
                    <p>Frontend Developer</p>
                </>
            )
        }

        <h3>Likes: {likes}</h3>

        <h3>Views: {views}</h3>

        <p>
            Status: {
                online ? "🟢 Online" : "🔴 Offline"
            }
        </p>
        <div className='buttons'>
            <button onClick={() => setLikes(likes+1)}>Like 👍🏻</button>
            <button onClick={() => setViews(views+1)}>View Profile</button>
            <button onClick={() => setVisible(!visible)}>Hide/ Show Profile</button>
            <button onClick={() => setOnline(!online)}>Toggle Status</button>
            <button onClick={() => setDarkMode(!darkMode)}>Toggle Theme</button>
        </div>
    </div>
  )
}

export default UserDashboard