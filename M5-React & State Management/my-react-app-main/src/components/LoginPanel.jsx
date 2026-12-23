import React, { useEffect, useRef } from 'react'

const LoginPanel = () => {

    const usernameRef = useRef(null);
    const passwordRef = useRef(null);
    const renderCount = useRef(0);
    const helpRef = useRef(null);

    renderCount.current++;

    useEffect(() => {
        usernameRef.current.focus();
    }, [])

  return (
    <>
    <div className='login-card'>
        <h2>Login</h2>

        <input ref={usernameRef} type="text" placeholder='Username'/>

        <input ref={passwordRef} type="password" placeholder='Password'/>

        <p>Render Count: {renderCount.current}</p>

        <button onClick={() => passwordRef.current.focus()}>Focus Password</button>
        <button>Login</button>
        <button onClick={() => helpRef.current.srollIntoView({beahvior: "smooth"})}>Help</button>
    </div>
    <div ref={helpRef} className='help-section'>
        <h2>Help</h2>
        <p>Contact support@example.com</p>
    </div>
    </>
    
  )
}

export default LoginPanel