import { JSX } from "react";
import { Navigate } from "react-router-dom";

interface ProtectedRouteProps {
	children: JSX.Element;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
	const isAuth = localStorage.getItem("isAuthenticated");

	if (!isAuth) {
		return <Navigate to="/login" replace />;
	}
	return children;
};

export default ProtectedRoute;
