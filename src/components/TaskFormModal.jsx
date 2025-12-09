import { useEffect, useState } from "react";
import {
	Dialog,
	DialogTitle,
	DialogContent,
	DialogActions,
	TextField,
	Button,
	MenuItem,
	Alert,
    Box,
    useMediaQuery,
    useTheme
} from "@mui/material";
import axios from "axios";
import { useTaskContext } from "../contexts/TaskContext";
import TaskNotes from './TaskNotes';

function TaskFormModal({ open, onClose, task = null }) {
	const isEditing = !!task;
	const { triggerRefresh } = useTaskContext();
	const [formData, setFormData] = useState({
		title: "",
		description: "",
		dueDate: "",
		scheduledDate: "",
		categoryId: "",
	});
	const [categories, setCategories] = useState([]);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (task) {
			setFormData({
				title: task.title || "",
				description: task.description || "",
				dueDate: task.dueDate ? task.dueDate.split("T")[0] : "",
				scheduledDate: task.scheduledDate
					? task.scheduledDate.split("T")[0]
					: "",
				categoryId: task.categoryId || "",
			});
		}
	}, [task]);

	useEffect(() => {
		if (open) {
			fetchCategories();
		}
	}, [open]);

	const fetchCategories = async () => {
		try {
			const response = await axios.get("https://localhost:7081/api/categories");
			setCategories(response.data);
		} catch (err) {
			console.error("Error fetching categories:", err);
		}
	};

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async () => {
		if (!formData.title.trim()) {
			setError("Title is required");
			return;
		}

		try {
			setLoading(true);
			setError("");

			const taskData = {
				title: formData.title,
				description: formData.description || null,
				dueDate: formData.dueDate || null,
				scheduledDate: formData.scheduledDate || null,
				categoryId: formData.categoryId ? parseInt(formData.categoryId) : null,
			};

			if (isEditing) {
                await axios.put(`https://localhost:7081/api/tasks/${task.id}`, taskData);
                triggerRefresh('Task updated successfully!');
			} else {
				await axios.post("https://localhost:7081/api/tasks", taskData);
				triggerRefresh("Task created successfully!");
			}
            
			onClose();

			setFormData({
				title: "",
				description: "",
				dueDate: "",
				scheduledDate: "",
				categoryId: "",
			});
		} catch (err) {
			console.error("Error saving task:", err);
			setError(err.response?.data?.message || "Failed to save task");
		} finally {
			setLoading(false);
		}
	};

    const handleDelete = async () => {
        if (!window.confirm('Are you sure you want to delete this task? This action cannot be undone.')) {
            return;
        }

        try {
            setLoading(true);
            await axios.delete(`https://localhost:7081/api/tasks/${task.id}`);
            triggerRefresh('Task deleted successfully!');
            onClose();
        } catch (err) {
            console.error('Error deleting task:', err);
            setError('Failed to delete task');
        } finally {
            setLoading(false);
        }
    };

	return (
		<Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth fullScreen={useMediaQuery(useTheme().breakpoints.down('sm'))}>
			<DialogTitle>
                {isEditing ? 'Edit Task' : 'Create New Task'}
            </DialogTitle>
			<DialogContent>
				{error && (
					<Alert severity="error" sx={{ mb: 2 }}>
						{error}
					</Alert>
				)}
				<TextField
					fullWidth
					label="Title"
					name="title"
					value={formData.title}
					onChange={handleChange}
					margin="normal"
					required
				/>
				<TextField
					fullWidth
					label="Description"
					name="description"
					value={formData.description}
					onChange={handleChange}
					margin="normal"
					multiline
					rows={3}
				/>
				<TextField
					fullWidth
					label="Due Date"
					name="dueDate"
					value={formData.dueDate}
					onChange={handleChange}
					margin="normal"
					type="date"
					InputLabelProps={{ shrink: true }}
				/>
				<TextField
					fullWidth
					label="Scheduled Date"
					name="scheduledDate"
					value={formData.scheduledDate}
					onChange={handleChange}
					margin="normal"
					type="date"
					InputLabelProps={{ shrink: true }}
				/>
				<TextField
					fullWidth
					label="Category"
					name="categoryId"
					value={formData.categoryId}
					onChange={handleChange}
					margin="normal"
					select
				>
					{categories.map((option) => (
						<MenuItem key={option.id} value={option.id}>
							{option.name}
						</MenuItem>
					))}
				</TextField>

                {isEditing && task && (
                    <TaskNotes taskId={task.id} />
                )}
			</DialogContent>
			<DialogActions>
                {isEditing && (
                    <Box sx={{ flexGrow: 1 }}>
                        <Button
                            onClick={handleDelete}
                            color="error"
                            disabled={loading}
                        >
                            Delete
                        </Button>
                    </Box>
                )}

				<Button onClick={onClose}>Cancel</Button>
				<Button onClick={handleSubmit} variant="contained" disabled={loading}>
					{loading ? "Saving..." : isEditing ? "Save Changes" : 'Create Task'}
				</Button>
			</DialogActions>
		</Dialog>
	);
}

export default TaskFormModal;
