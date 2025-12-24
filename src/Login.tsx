import axios, { AxiosError } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
	const [userName, setUserName] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const navigate = useNavigate();

	const handleLogin = async (e) => {
		e.preventDefault();

		setError("");
		setIsLoading(true);

		try {
			const response = await axios.post(
				"https://suryaputra-mockapi-a-chatbotapp-3.onrender.com/login/",
				{
					userName,
					password,
				}
			);

			const token = response.data.token || response.data.accessToken;

			if (!token) {
				throw new Error("No token returned from API");
			}

			localStorage.setItem("token", token);
			localStorage.setItem("isAuthenticated", "true");

			navigate("/search");
		} catch (err) {
			if (axios.isAxiosError(err)) {
				const axiosErr = err as AxiosError<{ message: string }>;
				if (axiosErr.response) {
					setError(axiosErr.response.data?.message || "Login failed");
				} else {
					setError("Network error. Please try again.");
				}
			} else {
				setError((err as Error).message || "Something went wrong");
			}
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="min-h-screen flex items-center justify-center text-start bg-blue-300">
			<div className="p-top">
				<h3 className="text-xl font-bold text-center text-black">WELCOME!!!</h3>
				<br />
				<form
					onSubmit={handleLogin}
					className="bg-white p-6 rounded shadow-md w-80"
				>
					<h2 className="text-xl font-bold mb-4 text-center">Login</h2>

					{error && <p className="text-red-500 text-sm mb-2">{error}</p>}

					<input
						type="text"
						placeholder="Username"
						className="w-full mb-3 p-2 border rounded"
						value={userName}
						onChange={(e) => setUserName(e.target.value)}
						required
					/>

					<input
						type="password"
						placeholder="Password"
						className="w-full mb-4 p-2 border rounded"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						required
					/>

					<button
						type="submit"
						disabled={isLoading}
						className="w-full bg-blue-600 text-white py-2 rounded"
					>
						{isLoading ? "Logging in..." : "Login"}
					</button>
				</form>
			</div>
		</div>
	);
};

export default Login;
