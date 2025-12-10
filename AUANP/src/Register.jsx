import './login.css';
import logo from './assets/logo.png'
import { useState } from 'react';
import Squares from './components/Square';





function Register() {

    const [email, setEmail] = useState("");
    const [pass, setPassword] = useState("")


        const submitRegister = async()=> {

            await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(
                    {
                        user: email,
                        password: pass
                    }
                )
            })

            alert('Register Successfully!')

        }

    return(

         <>
              
                <div className="squares-bg">
                    <Squares
                        speed={0.2}
                        squareSize={40}
                        direction="diagonal"
                        borderColor="#131111ff"
                        hoverFillColor="#222"
                    />


                </div>

            <div className="login-wrapper">
                <div className="login-box">
                    <h1>REGISTER</h1>
                    <input type="text" placeholder="username" />
                    <input type="password" placeholder="password" />
                    <button onClick={submitRegister}>CREATE ACCOUNT</button>
                    <br></br>
                    <h5>Do you have an account? <a href='/'>Login</a></h5>
                    <h1 className='ctc'>IMAGINATION IS MORE IMPORTANT THAN KNOWLEDGE.</h1>
                </div>

            </div>


        </>
    
    
    )

}


export default Register