import { Container, Typography, Paper, useMediaQuery, useTheme } from "@mui/material";
import TaskList from "../components/TaskList";
import { theme } from "../theme";

function AllTasks() {
    const muiTheme = useTheme();
    const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

	return (
		<Container maxWidth="lg" sx={{ py: isMobile ? 2 : 4 }}>
			<Paper
				elevation={0}
				sx={{
					p: isMobile ? 2 : 4,
					borderRadius: 3,
					background: "rgba(255, 255, 255, 0.9)",
					backdropFilter: "blur(10px)",
					border: "1px solid rgba(255,255,255,0.3)",
				}}
			>
				<Typography
					variant={isMobile ? "body" : "h4"}
					gutterBottom
					sx={{
						background: theme.gradients.allTasks,
						WebkitBackgroundClip: "text",
						WebkitTextFillColor: "transparent",
						fontWeight: "bold",
						mb: 1,
					}}
				>
					📋 All Tasks
				</Typography>
				<Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
					Complete list of all your tasks across all dates
				</Typography>
				<TaskList
					apiEndpoint="https://localhost:7081/api/tasks"
					emptyMessage="No tasks found. Create your first task!"
				/>
			</Paper>
		</Container>
	);
}

export default AllTasks;
