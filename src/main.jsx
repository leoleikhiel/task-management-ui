import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { AuthProvider } from "./contexts/AuthContext";
import { TaskProvider } from "./contexts/TaskContext.jsx";
import { CalendarProvider } from "./contexts/CalendarContext.jsx";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";

ReactDOM.createRoot(document.getElementById("root")).render(
	<React.StrictMode>
		<GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
			<BrowserRouter>
				<AuthProvider>
					<TaskProvider>
						<CalendarProvider>
							<App />
						</CalendarProvider>
					</TaskProvider>
				</AuthProvider>
			</BrowserRouter>
		</GoogleOAuthProvider>
	</React.StrictMode>
);
