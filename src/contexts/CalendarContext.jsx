import { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const CalendarContext = createContext();

export const CalendarProvider = ({ children }) => {
	const [calendarStatus, setCalendarStatus] = useState({
		isConnected: false,
		lastSync: null,
		syncedTasksCount: 0,
		pendingTasksCount: 0,
		failedTasksCount: 0,
	});
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		fetchCalendarStatus();
	}, []);

	const fetchCalendarStatus = async () => {
		try {
			const response = await axios.get(
				"https://localhost:7081/api/calendar/status"
			);
			setCalendarStatus(response.data);
		} catch (error) {
			console.error("Failed to fetch calendar status:", error);
		}
	};

	const connectCalendar = async () => {
		try {
			setLoading(true);

			const response = await axios.get(
				"https://localhost:7081/api/calendar/auth-url"
			);
			const authUrl = response.data.authUrl;

			const width = 600;
			const height = 700;
			const left = window.screen.width / 2 - width / 2;
			const top = window.screen.height / 2 - height / 2;

			const popup = window.open(
				authUrl,
				"Google Calendar Authorization",
				`width=${width},height=${height},left=${left},top=${top}`
			);

			if (!popup || popup.closed || typeof popup.closed === "undefined") {
				alert("Popup blocked! Please allow popups for this site.");
				setLoading(false);
				return;
			}

            const handleMessage = async (event) => {
                if (event.data.type === "GOOGLE_OAUTH_SUCCESS") {
                    const authCode = event.data.code;

                    try {
                        await axios.post('https://localhost:7081/api/calendar/connect', {
                            authorizationCode: authCode
                        });

                        await fetchCalendarStatus();

                        window.removeEventListener('message', handleMessage);
                    } catch (error) {
                        console.error('Failed to exchange code:', error);
                        alert('Failed to connect calendar. Please try again.');
                    } finally {
                        setLoading(false);
                    }
                }
            };
    
            window.addEventListener('message', handleMessage);

			const pollTimer = setInterval(async () => {
				if (popup.closed) {
					clearInterval(pollTimer);
					await fetchCalendarStatus();
					setLoading(false);
				}
			}, 1000);
		} catch (error) {
			console.error("Failed to connect calendar:", error);
			setLoading(false);
		}
	};

	const disconnectCalendar = async () => {
		try {
			setLoading(true);
			await axios.delete("https://localhost:7081/api/calendar/disconnect");
			await fetchCalendarStatus();
		} catch (error) {
			console.error("Failed to disconnect calendar:", error);
		} finally {
			setLoading(false);
		}
	};

	const syncAllTasks = async () => {
		try {
			setLoading(true);
			const response = await axios.post(
				"https://localhost:7081/api/calendar/sync/all"
			);
			await fetchCalendarStatus();
			return response.data;
		} catch (error) {
			console.error("Failed to sync tasks:", error);
			throw error;
		} finally {
			setLoading(false);
		}
	};

	const syncTask = async (taskId) => {
		try {
			const response = await axios.post(
				`https://localhost:7081/api/calendar/sync/task/${taskId}`
			);
			await fetchCalendarStatus();
			return response.data;
		} catch (error) {
			console.error(`Failed to sync task ${taskId}:`, error);
			throw error;
		}
	};

	return (
		<CalendarContext.Provider
			value={{
				calendarStatus,
				loading,
				connectCalendar,
				disconnectCalendar,
				syncAllTasks,
				syncTask,
				fetchCalendarStatus,
			}}
		>
			{children}
		</CalendarContext.Provider>
	);
};

export const useCalendar = () => {
	const context = useContext(CalendarContext);
	if (!context) {
		throw new Error("useCalendar must be used within CalendarProvider");
	}
	return context;
};
