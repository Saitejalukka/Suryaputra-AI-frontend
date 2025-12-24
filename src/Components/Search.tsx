import axios, { AxiosError } from "axios";
import React, { useEffect, useState } from "react";

const Main = () => {
	const getInitialTheme = () => {
		const saved = localStorage.getItem("theme");
		if (saved === "dark") return true;
		if (saved === "light") return false;
		return window.matchMedia("(prefers-color-scheme: dark)").matches;
	};

	const [isDarkMode, setIsDarkMode] = useState(getInitialTheme);
	const [submitted, setSubmitted] = useState(false);
	const [q, setQ] = useState("");
	const [showResponse, setShowResponse] = useState(false);
	const [answerText, setAnswerText] = useState("");
	const [showAnswer, setShowAnswer] = useState(false);
	const [error, setError] = useState(false);
	const [errorMessage, setErrorMessage] = useState(""); 
	const [isLoading, setIsLoading] = useState(false);

	const isGibberish = (input: string) => {
		const cleanedq = input.replace(/[^A-Za-z]/g, "").toLowerCase();
		if (cleanedq.length < 3) return false;
		return !/[aeiou]/.test(cleanedq); 
	};

	const askQuestion = async (query: string) => {
		try {
			const res = await axios.post(
				"https://suryaputra-mockapi-a-chatbotapp-3.onrender.com/search",
				{ question: query }
			);
			const data = res.data;
			setShowResponse(true);
			setAnswerText(data.answer);
			setSubmitted(true);
			setError(false);
			setErrorMessage("");
			setShowAnswer(true);
		} catch (error) {
			setSubmitted(false);
			setShowResponse(false);
			setAnswerText("");
			setShowAnswer(false);
			setError(true);

			const axiosErrorResponse = error as AxiosError<{ message: string }>;
			setErrorMessage(
				axiosErrorResponse?.response?.data?.message || "API Error"
			);
		} finally {
			setIsLoading(false);
		}
	};

	const Submit = async (e) => {
		e.preventDefault();

		if (isGibberish(q)) {
			setError(true);
			setErrorMessage("Please enter relavent prompts to know something.");
			setShowResponse(false);
			setShowAnswer(false);
			setSubmitted(false);
			return; 
		}


		setError(false);
		setErrorMessage("");
		setIsLoading(true);
		setSubmitted(false);
		setShowResponse(false);
		setShowAnswer(false);

		await askQuestion(q);
	};

	useEffect(() => {
		if (isDarkMode) {
			document.documentElement.classList.add("dark");
			localStorage.setItem("theme", "dark");
		} else {
			document.documentElement.classList.remove("dark");
			localStorage.setItem("theme", "light");
		}
	}, [isDarkMode]);

	const toggleMode = () => setIsDarkMode((prev: boolean) => !prev);

	return (
		<div
			className={`bg-cover bg-center w-[100vw] h-[100vh] overflow-hidden ${
				isDarkMode ? "bg-black text-white" : "bg-white text-black"
			}`}
		>
			<button
				onClick={toggleMode}
				className={`static top-4 left-4 px-4 py-2 rounded shadow ${
					isDarkMode ? "bg-white text-black" : "bg-black text-white"
				}`}
			>
				{isDarkMode ? "Light" : "Dark"}
			</button>

			<div className="flex flex-col items-center justify-center h-full">
				<form onSubmit={Submit}>
					<label>Ask me Something???</label>
					<br />

					<input
						type="text"
						value={q}
						onChange={(e) => setQ(e.target.value)}
						placeholder="Ask anything"
						className="p-2 rounded border border-gray-500 dark:border-gray-600 bg-white dark:bg-gray-700 text-black dark:text-white"
					/>
					<br />

					<button
						type="submit"
						className="p-2 bg-blue-500 text-white rounded"
						disabled={!q.trim() || isLoading}
					>
						{isLoading ? "Loading..." : "Submit"}
					</button>
				</form>

				<div className="text-center ml-6">
					{error && <p className="text-red-500">{errorMessage}</p>}
					{submitted && !error && (
						<p className="text-green-400">Submitted Successfully!</p>
					)}
					{showAnswer && !error && !isLoading && (
						<div className="max-w-xl mx-auto mt-4">
							<p className="text-wrap text-center">{answerText}</p>
						</div>
					)}
				</div>
			</div>
		</div>
	);
};

export default Main;
