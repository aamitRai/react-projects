import React from 'react';
import { useState } from 'react';
const Login = ({handleLogin}) => {
    const [email, setEmail] = useState('');
    const [password, setpassword] = useState('');

    const submitHandler = (e) => {
        e.preventDefault()
        console.log(email, password)
        
        handleLogin(email,password);
        setEmail('')
        setpassword('')
    }
    return <>
        <div className='flex item-center justify-center'>Login
            <br />
            <div className="div">

                <form onSubmit={(e) => { submitHandler(e) }}>
                    Id: <input type='email' value={email} onChange={(e) => {
                        setEmail(e.target.value)
                    }}></input><br />
                    Password: <input type='password' value={password}
                        onChange={(e) => {
                            setpassword(e.target.value)
                        }}
                    >
                    </input><br />
                    <button type="submit"> log in</button>
                </form>
            </div>

        </div>

    </>
}

export default Login