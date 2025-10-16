// src/components/signup/Signup.js
import React, { useState } from "react";
import "./Signup.scss";
import { auth, googleProvider, githubProvider } from "../../firebaseConfig";
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";

const Signup = ({ onSignup }) => {
    const [credentials, setCredentials] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
        setError("");
    };

    // Email/Password Signup
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const userCredential = await createUserWithEmailAndPassword(
                auth,
                credentials.email,
                credentials.password
            );
            console.log("User registered:", userCredential.user);
            localStorage.setItem("isLoggedIn", "true");
            onSignup(true); // Notify parent that signup is successful
        } catch (err) {
            console.error(err);
            setError("Signup failed. " + err.message);
        } finally {
            setIsLoading(false);
        }
    };

    // Google signup
    const handleGoogleSignup = async () => {
        try {
            const result = await signInWithPopup(auth, googleProvider);
            console.log("Google user registered:", result.user);
            localStorage.setItem("isLoggedIn", "true");
            onSignup(true);
        } catch (err) {
            console.error(err);
            setError("Google signup failed. Try again.");
        }
    };

    // GitHub signup
    const handleGithubSignup = async () => {
        try {
            const result = await signInWithPopup(auth, githubProvider);
            console.log("GitHub user registered:", result.user);
            localStorage.setItem("isLoggedIn", "true");
            onSignup(true);
        } catch (err) {
            console.error(err);
            setError("GitHub signup failed. Try again.");
        }
    };

    return (
        <div className="signup-container">
            <div className="signup-card">
                <h2>Create Account</h2>
                {error && <div className="error-message">{error}</div>}

                {/* Social Signup Buttons */}
                <div className="social-signup">
                    <button className="google-btn" onClick={handleGoogleSignup}>Sign up with Google</button>
                    <button className="github-btn" onClick={handleGithubSignup}>Sign up with GitHub</button>
                </div>

                <div className="divider"><span>Or sign up with email</span></div>

                {/* Email/Password Signup Form */}
                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={credentials.email}
                        onChange={handleChange}
                        required
                    />
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={credentials.password}
                        onChange={handleChange}
                        required
                    />
                    <button type="submit" disabled={isLoading}>
                        {isLoading ? "Signing Up..." : "Sign Up"}
                    </button>
                </form>

                <div className="login-link">
                    Already have an account? <button onClick={() => window.location.href = "#login"}>Log in</button>
                </div>
            </div>
        </div>
    );
};

export default Signup;
