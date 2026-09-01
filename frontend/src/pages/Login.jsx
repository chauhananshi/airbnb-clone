// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate();

// //   const handleLogin = (e) => {
// //     e.preventDefault();

// //     if (!email || !password) {
// //       alert("Please enter email and password");
// //       return;
// //     }

// //     alert("Login successful");
// //   };

// const handleLogin = (e) => {
//   e.preventDefault();

//   if (!email || !password) {
//     alert("Please enter email and password");
//     return;
//   }

//   localStorage.setItem("isLoggedIn", "true");

//   alert("Login successful");
//   navigate("/");
// };

//   return (
//     <div className="login-page">
//       <form className="login-box" onSubmit={handleLogin}>
//         <h2>Log in or sign up</h2>

//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//         />

//         <input
//           type="password"
//           placeholder="Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//         />

//         <button type="submit">
//           Continue
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Login;




import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    try {
      // const response = await fetch("http://localhost:5000/api/login", {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/login`, {
        
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      // Save login status
     // localStorage.setItem("isLoggedIn", "true");

      // Save user information
      localStorage.setItem("user", JSON.stringify(data.user));
      // localStorage.setItem("user", JSON.stringify(data.user));

      alert("Login successful");
      localStorage.setItem("isLoggedIn", "true");
      navigate("/");
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <form className="login-box" onSubmit={handleLogin}>
        <h2>Log in or sign up</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Continue
        </button>

        <p>
          Don't have an account?{" "}
          <span
            onClick={() => navigate("/signup")}
            style={{
              cursor: "pointer",
              textDecoration: "underline",
            }}
          >
            Sign up
          </span>
        </p>
      </form>
    </div>
  );
}

export default Login;