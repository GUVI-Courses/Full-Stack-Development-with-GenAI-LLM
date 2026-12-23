import React, { useState } from 'react'

const RegistrationForm = () => {

    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        about: "",
        course: "",
        acceptTerms: false,
    });

    function handleChange(event){
        const {name, value, type, checked} = event.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        })
    }

    function handleSubmit(event){
        event.preventDefault();

        if(!formData.name || !formData.email || !formData.password || !formData.confirmPassword){
            setError("Please fill all fields");
            return
        }

        if(!formData.email.includes("@")){
            setError("Enter a vaild email address");
            return;
        }

        if(formData.password.length < 6){
            setError("Passwrod must be at least 6 characters");
            return;
        }

        if(formData.password !== formData.confirmPassword){
            setError("Password do no match")
            return;
        }

        setError("");

        alert("Registratioc Successfull")

        setFormData({
            name: "",
            email: "",
            password: "",
            confirmPassword: "",
            about: "",
            course: "",
            acceptTerms: false,
        })

        // console.log("Form Submitted")
    }

  return (
    <div className='form-container'>
        <h2>User Registration</h2>

        <form onSubmit={handleSubmit}>
            {error && <p className='error'>{error}</p>}

            <input type="text" placeholder='Full Name' value={formData.name} name='name' onChange={handleChange}/>

            <input type="email" placeholder='Email' value={formData.email} name='email' onChange={handleChange}/>

            <input type="password" placeholder='Password' value={formData.password} name='password' onChange={handleChange}/>

            <input type="password" placeholder='Confirm Password' value={formData.confirmPassword} name='confirmPassword' onChange={handleChange}/>

            <textarea name="about" placeholder='Tell us about yourself' value={formData.about} onChange={handleChange}></textarea>

            <select name="course" value={formData.course} onChange={handleChange}>
                <option value="">Choose Course</option>
                <option value="React">React</option>
                <option value="Node">Node</option>
                <option value="Java">Java</option>
            </select>

            <label>
                <input type="checkbox" name='acceptTerms' checked={formData.acceptTerms} onChange={handleChange}/>
                Accept terms & Conditions
            </label>

            <button type='submit'>Register</button>
        </form>
    </div>
  )
}

export default RegistrationForm