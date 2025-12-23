import {
	Card,
	CardContent,
	Typography,
	Checkbox,
	Box,
	Chip,
	useMediaQuery,
	useTheme,
} from "@mui/material";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { theme } from "../theme";
import TaskSyncButton from "./TaskSyncButton";

const getCategoryColor = (categoryName) => {
	return theme.colors.categories[categoryName] || "#757575";
};

function TaskCard({ task, onToggleComplete, onClick }) {
	const muiTheme = useTheme();
	const isMobile = useMediaQuery(muiTheme.breakpoints.down("sm"));
	const formatDate = (dateString) => {
		if (!dateString) return "No due date";
		const date = new Date(dateString);
		return date.toLocaleDateString("en-PH", {
			month: "short",
			day: "numeric",
			year: "numeric",
		});
	};

	const isOverdue =
		!task.isCompleted && task.dueDate && new Date(task.dueDate) < new Date();

	return (
		<Card
			onClick={() => onClick(task)}
			sx={{
				mb: 2,
				opacity: task.isCompleted ? 0.7 : 1,
				borderLeft: isOverdue
					? `4px solid ${theme.colors.error}`
					: task.isCompleted
					? `4px solid ${theme.colors.success}`
					: "4px solid transparent", // Add transparent border for alignment
				transition: "all 0.2s ease-in-out",
				background: "white", // Ensure solid white background
				"&:hover": {
					transform: "translateY(-2px)",
					boxShadow: 4,
					cursor: "pointer",
					borderLeftColor:
						!isOverdue && !task.isCompleted ? theme.colors.primary : undefined,
				},
			}}
		>
			<CardContent sx={{ p: isMobile ? 2 : 3 }}>
				<Box sx={{ display: "flex", alignItems: "flex-start" }}>
					<Box onClick={(e) => e.stopPropagation()}>
						<Checkbox
							checked={task.isCompleted}
							onChange={() => onToggleComplete(task.id)}
							icon={<CheckCircleIcon />}
							checkedIcon={<CheckCircleIcon />}
							sx={{
								mt: -1,
								color: task.isCompleted ? theme.colors.success : "default",
								"&.Mui-checked": {
									color: theme.colors.success,
								},
							}}
						/>
					</Box>
					{/* Task Content */}
					<Box sx={{ flexGrow: 1 }}>
						<Typography
							variant={isMobile ? "body1" : "h6"}
							sx={{
								textDecoration: task.isCompleted ? "line-through" : "none",
								mb: 1,
							}}
						>
							{task.title}
						</Typography>

						{task.description && (
							<Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
								{task.description}
							</Typography>
						)}

						{/* Chips for metadata */}
						<Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
							{task.dueDate && (
								<Chip
									icon={
										<AccessTimeIcon sx={{ fontSize: 16, color: "inherit" }} />
									}
									label={formatDate(task.dueDate)}
									size="small"
									color={isOverdue ? "error" : "default"}
									variant={isOverdue ? "filled" : "outlined"}
								/>
							)}
							{task.category && (
								<Chip
									label={task.category.name}
									size="small"
									variant="outlined" // Change to outlined instead of filled
									sx={{
										borderColor: getCategoryColor(task.category.name),
										color: getCategoryColor(task.category.name),
										fontWeight: 500,
										bgcolor: `${getCategoryColor(task.category.name)}10`, // 10% opacity background
									}}
								/>
							)}
						</Box>
					</Box>
					<Box onClick={(e) => e.stopPropagation()} sx={{ ml: 1 }}>
						<TaskSyncButton task={task} />
					</Box>
				</Box>
			</CardContent>
		</Card>
	);
}

export default TaskCard;
