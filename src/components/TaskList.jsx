import { useEffect, useState } from "react";
import {
	Box,
	CircularProgress,
	Alert,
	Typography,
	Snackbar,
} from "@mui/material";
import TaskCard from "./TaskCard";
import axios from "axios";
import { useTaskContext } from "../contexts/TaskContext";
import { theme } from "../theme";
import TaskFormModal from "./TaskFormModal";

function TaskList({ apiEndpoint, emptyMessage }) {
	const [tasks, setTasks] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");
	const [snackbar, setSnackbar] = useState({ open: false, message: "" });
	const { refreshTrigger, successMessage, clearMessage } = useTaskContext();
	const [editTask, setEditTask] = useState(null);

	const fetchTasks = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await axios.get(apiEndpoint);
			setTasks(response.data);
		} catch (err) {
			console.error("Error fetching tasks:", err);
			setError("Failed to load tasks. Please try again.");
		} finally {
			setLoading(false);
		}
	};

	const handleToggleComplete = async (taskId) => {
		try {
			const task = tasks.find((t) => t.id === taskId);
			if (!task) return;

			setTasks(
				tasks.map((t) =>
					t.id === taskId ? { ...t, isCompleted: !t.isCompleted } : t
				)
			);

			await axios.put(`https://localhost:7081/api/tasks/${taskId}`, {
				...task,
				isCompleted: !task.isCompleted,
			});

			console.log("Task updated successfully!");

			const message = task.isCompleted
				? "Task marked as incomplete"
				: "Task marked as complete";

			setSnackbar({ open: true, message });
		} catch (err) {
			console.error("Error updating task:", err);
			setError("Failed to update tasks");
			fetchTasks();
		}
	};

	useEffect(() => {
		fetchTasks();
	}, [refreshTrigger, apiEndpoint]);

	useEffect(() => {
		if (successMessage) {
			setSnackbar({ open: true, message: successMessage });
			clearMessage();
		}
	}, [successMessage, clearMessage]);

	return (
		<Box>
			{loading && (
				<Box
					sx={{
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						mt: 8,
						gap: 2,
					}}
				>
					<CircularProgress size={60} thickness={4} />
					<Typography variant="body2" color="text.secondary">
						Loading tasks...
					</Typography>
				</Box>
			)}
			{error && (
				<Alert severity="error" sx={{ mb: 2 }}>
					{error}
				</Alert>
			)}
			{!loading && !error && tasks.length === 0 && (
				<Box
					sx={{
						textAlign: "center",
						mt: 8,
						p: 4,
						bgcolor: "#f5f5f5",
						borderRadius: 2,
					}}
				>
					<Typography
						variant="h1"
						sx={{
							fontSize: "5rem",
							mb: 2,
							filter: "grayscale(0.3)",
						}}
					>
						📋
					</Typography>
					<Typography variant="h6" color="text.secondary" gutterBottom>
						{emptyMessage}
					</Typography>
					<Typography
						variant="body2"
						color="text.secondary"
						sx={{ mt: 1, mb: 3 }}
					>
						Click the floating button in the bottom right corner to create your
						first task
					</Typography>
					{/* Add visual hint */}
					<Box
						sx={{
							display: "inline-flex",
							alignItems: "center",
							gap: 1,
							color: "text.secondary",
						}}
					>
						<Typography variant="body2">Look for</Typography>
						<Box
							sx={{
								bgcolor: theme.colors.primary,
								color: "white",
								borderRadius: "50%",
								width: 40,
								height: 40,
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								fontSize: "1.5rem",
								animation: "pulse 2s infinite",
							}}
						>
							+
						</Box>
					</Box>
				</Box>
			)}
			{!loading && !error && tasks.length > 0 && (
				<Box>
					{tasks.map((task) => (
						<TaskCard
							key={task.id}
							task={task}
							onToggleComplete={handleToggleComplete}
							onClick={(task) => setEditTask(task)}
						/>
					))}
				</Box>
			)}
			<Snackbar
				open={snackbar.open}
				autoHideDuration={3000}
				onClose={() => setSnackbar({ ...snackbar, open: false })}
				message={snackbar.message}
				anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
			/>
			<TaskFormModal
				open={!!editTask}
				onClose={() => setEditTask(null)}
				task={editTask}
			/>
		</Box>
	);
}

export default TaskList;
