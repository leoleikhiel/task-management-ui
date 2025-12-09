import { useState, useEffect } from "react";
import {
	Container,
	Typography,
	Paper,
	Box,
	CircularProgress,
	Alert,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";
import "../calendar-styles.css";
import axios from "axios";
import { useTaskContext } from "../contexts/TaskContext";
import TaskFormModal from "../components/TaskFormModal";
import { theme } from "../theme";

const localizer = momentLocalizer(moment);

function CalendarView() {
	const [events, setEvents] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [selectedTask, setSelectedTask] = useState(null);
	const { refreshTrigger } = useTaskContext();
	const muiTheme = useTheme();
	const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));
	const [currentView, setCurrentView] = useState(isMobile ? "day" : "month");
	const [currentDate, setCurrentDate] = useState(new Date());

	useEffect(() => {
		fetchTasks();
	}, [refreshTrigger]);

	const fetchTasks = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await axios.get("https://localhost:7081/api/tasks");

			const calendarEvents = response.data
				.filter((task) => task && (task.scheduledDate || task.dueDate))
				.map((task) => {
					const dateToUse = task.scheduledDate || task.dueDate;
					const eventDate = new Date(dateToUse);

					const event = {
						id: task.id,
						title: task.title || "Untitled Task", // Fallback for missing title
						start: eventDate,
						end: eventDate,
						allDay: true,
						resource: task,
					};
					return event;
				});

			setEvents(calendarEvents);
		} catch (err) {
			console.error("Error fetching tasks:", err);
			setError("Failed to load calendar. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	const eventStyleGetter = (event) => {
		if (!event || !event.resource) {
			return {
				style: {
					backgroundColor: theme.colors.primary,
					borderRadius: "4px",
					color: "white",
					border: "none",
					display: "block",
				},
			};
		}

		const task = event.resource;
		const isOverdue =
			!task.isCompleted && task.dueDate && new Date(task.dueDate) < new Date();

		let backgroundColor = theme.colors.primary;

		if (task.isCompleted) {
			backgroundColor = theme.colors.success;
		} else if (isOverdue) {
			backgroundColor = theme.colors.error;
		}

		return {
			style: {
				backgroundColor,
				borderRadius: "4px",
				opacity: task.isCompleted ? 0.7 : 1,
				color: "white",
				border: "none",
				display: "block",
			},
		};
	};

	const handleSelectEvent = (event) => {
		if (event && event.resource) {
			setSelectedTask(event.resource);
		} else {
			console.error("Event missing resource:", event);
		}
	};

	// Add these handlers
	const handleNavigate = (date) => {
		setCurrentDate(date);
	};

	const handleViewChange = (view) => {
		setCurrentView(view);
	};

	if (loading) {
		return (
			<Container maxWidth="lg" sx={{ py: 4 }}>
				<Box sx={{ display: "flex", justifyContent: "center", mt: 8 }}>
					<CircularProgress />
				</Box>
			</Container>
		);
	}

	if (!events || events.length === 0) {
		return (
			<Container maxWidth="lg" sx={{ py: isMobile ? 2 : 4 }}>
				<Paper elevation={0} sx={{ p: isMobile ? 2 : 4 }}>
					<Box sx={{ textAlign: "center", py: 4 }}>
						<Typography variant="h6" color="text.secondary">
							No scheduled tasks yet
						</Typography>
					</Box>
				</Paper>
			</Container>
		);
	}

	return (
		<Container maxWidth="lg" sx={{ py: isMobile ? 2 : 4 }}>
			<Paper
				elevation={0}
				sx={{
					p: isMobile ? 2 : 4,
					borderRadius: 3,
					background: "rgba(255,255,255,0.95)",
					border: "1px solid rgba(255,255,255,0.3)",
				}}
			>
				<Typography
					variant="h4"
					gutterBottom
					sx={{
						background: theme.gradients.calendar,
						WebkitBackgroundClip: "text",
						WebkitTextFillColor: "transparent",
						fontWeight: "bold",
						mb: 1,
					}}
				>
					📅 Calendar
				</Typography>

				<Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
					Visual timeline of all your tasks
				</Typography>

				{error && (
					<Alert severity="error" sx={{ mb: 2 }}>
						{error}
					</Alert>
				)}
				<Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
						<Box
							sx={{
								width: 16,
								height: 16,
								bgcolor: theme.colors.primary,
								borderRadius: 1,
							}}
						/>
						<Typography variant="caption">Upcoming</Typography>
					</Box>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
						<Box
							sx={{
								width: 16,
								height: 16,
								bgcolor: theme.colors.success,
								borderRadius: 1,
								opacity: 0.7,
							}}
						/>
						<Typography variant="caption">Completed</Typography>
					</Box>
					<Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
						<Box
							sx={{
								width: 16,
								height: 16,
								bgcolor: theme.colors.error,
								borderRadius: 1,
							}}
						/>
						<Typography variant="caption">Overdue</Typography>
					</Box>
				</Box>
				<Box
					sx={{
						height: isMobile ? 400 : 600,
						bgcolor: "white",
						borderRadius: 2,
						p: isMobile ? 1 : 2,
						position: "relative", // Add this
						zIndex: 10, // Add this
						"& .rbc-toolbar": {
							position: "relative",
							zIndex: 100, // Increase this dramatically
							pointerEvents: "auto", // Force pointer events
						},
						"& .rbc-toolbar button": {
							position: "relative",
							zIndex: 101, // Even higher
							pointerEvents: "auto", // Force clickable
							color: theme.colors.primary,
							border: `1px solid ${theme.colors.primary}`,
							backgroundColor: "white",
							padding: "6px 12px",
							borderRadius: "4px",
							fontSize: "0.875rem",
							fontWeight: 500,
							cursor: "pointer",
							transition: "all 0.2s",
							"&:hover": {
								backgroundColor: theme.colors.primary,
								color: "white",
							},
						},
						"& .rbc-toolbar button.rbc-active": {
							backgroundColor: theme.colors.primary,
							color: "white",
							fontWeight: 600,
						},
					}}
				>
					<Calendar
						localizer={localizer}
						events={events}
						startAccessor="start"
						endAccessor="end"
						style={{ height: "100%" }}
						eventPropGetter={eventStyleGetter}
						onSelectEvent={handleSelectEvent}
						view={currentView}
						onView={handleViewChange}
						date={currentDate}
						onNavigate={handleNavigate}
						views={
							isMobile ? ["day", "agenda"] : ["month", "week", "day", "agenda"]
						}
						popup
						selectable
					/>
				</Box>
				{!loading && events.length === 0 && (
					<Box sx={{ textAlign: "center", py: 4 }}>
						<Typography variant="h6" color="text.secondary">
							No scheduled tasks yet
						</Typography>
						<Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
							Create tasks with due dates to see them on the calendar
						</Typography>
					</Box>
				)}
			</Paper>
			<TaskFormModal
				open={!!selectedTask}
				onClose={() => setSelectedTask(null)}
				task={selectedTask}
			/>
		</Container>
	);
}

export default CalendarView;
