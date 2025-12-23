import { Container, Typography, Paper, useMediaQuery, useTheme } from "@mui/material";
import TaskList from "../components/TaskList";
import { theme } from "../theme";
import CalendarConnect from '../components/CalendarConnect';

function Dashboard() {
	const muiTheme = useTheme();
	const isMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));

	return (
		<Container maxWidth="lg" sx={{ py: 4 }}>
			<Paper
				elevation={0}
				sx={{
					p: isMobile ? 2 : 4,
					borderRadius: 3,
					background: "rgba(255, 255, 255, 0.9)",
					backdropFilter: "blur(10px)",
					border: "1px solid rgba(255,255,255,0.3)",
					mb: 3
				}}
			>
				<CalendarConnect />
			</Paper>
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
						background: theme.gradients.dashboard,
						WebkitBackgroundClip: "text",
						WebkitTextFillColor: "transparent",
						fontWeight: "bold",
						mb: 1,
					}}
				>
					📌 Today's Focus
				</Typography>

				<Typography variant="subtitle1" color="text.secondary" sx={{ mb: 3 }}>
					Tasks scheduled or due today
				</Typography>

				<TaskList
					apiEndpoint="https://localhost:7081/api/tasks/today"
					emptyMessage="No tasks for today! Enjoy your free time or add something new."
				/>
			</Paper>
		</Container>
	);
}

export default Dashboard;
