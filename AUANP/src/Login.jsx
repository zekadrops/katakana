import './login.css';
import logo from './assets/logo.png'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Orb from './components/Orb';
import Squares from './components/Square';






function Login() {


    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const submitLogin = async () => {
        const response = await fetch('http://localhost:3000/register')
        const data = await response.json();

        const user = data.database.find(
            (e) => e.user === username && e.password === password
        );

        if (user) {
            alert('Login succesfully')
            localStorage.setItem("isLoggedIn", "true");
            navigate('/homepage')

        } else {
            alert("Not wkor");
        }
    }


    return (

        <>
              
                <div className="squares-bg">
                    <Squares
                        speed={0.2}
                        squareSize={45}
                        direction="diagonal"
                        borderColor="#131111ff"
                        hoverFillColor="#222"
                    />


                </div>

            <div className="login-wrapper">
                <div className="login-box">
                    <h1>WELCOME TO KATAKANA</h1>
                    <input type="text" placeholder="username" />
                    <input type="password" placeholder="password" />
                    <button onClick={submitLogin}>LOGIN</button>
                    <br></br>
                    <h5>Do you have an account? <a href='register'>Register</a></h5>
                    <h1 className='ctc'>IMAGINATION IS MORE IMPORTANT THAN KNOWLEDGE.</h1>
                </div>

            </div>


        </>


    )

}


export default Login