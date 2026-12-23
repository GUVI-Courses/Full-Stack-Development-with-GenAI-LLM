import React, { useState } from 'react'

const InteractiveCard = () => {

    const [count, setCount] = useState(0);
    const [likes, setLikes] = useState(0);
    const [isOn, setIsOn] = useState(false);
    const [showText, setShowText] = useState(true);

  return (
    <div className='profile-card'>

        <h2>Counter</h2>
        <h1>{count}</h1>
        <div className='buttons'>
            <button onClick={() => setCount(count+1)}>Increase</button>
            <button onClick={() => setCount(count-1)}>Decrease</button>
        </div>

        <h2>Likes</h2>
        <p>{likes}</p>
        <button onClick={() => setLikes(likes+1)}>Like ❤️</button>

        <h2>Light</h2>
        <p>
            {isOn ? "ON" : "OFF"}
        </p>
        <button onClick={() => setIsOn(!isOn)}>Toggle</button>

        <button onClick={() => setShowText(!showText)}>Show/Hide</button>
        {
            showText && (
                <p>
                    React State makes components interactive.
                </p>
            )
        }

    </div>
  )
}

export default InteractiveCard