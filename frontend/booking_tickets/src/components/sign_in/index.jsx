import { useState } from "react";
import { useNavigate } from "react-router-dom";
import './index.css'

const Sign_in = () => {
  const navigate=useNavigate();
  const [email, setEmail] = useState('');
  const [pas, setPas] = useState('');
  
  const handleSignIn = async (event) => {
    event.preventDefault();

    const response = await fetch("http://localhost:5001/users/");
    const data = await response.json();
    console.log(data)
     const correct=data.some(e=>( e.email===email && e.password ===pas))
     console.log(correct)
     if (correct){
      navigate("/home")

     }
     else{
         alert("wrong one")
         setEmail('')
         setPas('')
     }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSignIn}>
        <h2 className="title">Sign In</h2>

        <div className="input-group">
          <input 
            type="email" 
            name="email"
            value={email}
            required
            onChange={(event) => setEmail(event.target.value)}
          />
          <label>Email</label>
        </div>

        <div className="input-group">
          <input 
            type="password"  
            name="password"
            value={pas}
            required
            onChange={(event) => setPas(event.target.value)}  
          />
          <label>Password</label>
        </div>

        <button className="login-btn" type="submit">Login</button>
      </form>
    </div>
  );
};

export default Sign_in;
