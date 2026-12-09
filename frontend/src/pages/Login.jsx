
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginStudent } from "../services/StudentApi";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await loginStudent({
                email,
                password
            });

            alert(response.message);

            navigate("/", {
                state: {
                    message: "Login Successfully!"
                }
            });

        } catch (error) {
            alert(
                error.response?.data?.message || "Login Failed"
            );
        }
    };

    return (
        <div>
            <h2>Student Login</h2>

            <form onSubmit={handleLogin}>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;
