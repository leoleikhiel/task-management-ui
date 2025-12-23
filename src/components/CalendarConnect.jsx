import { useState } from "react";
import {
	Card,
	CardContent,
	Typography,
	Button,
	Box,
	Alert,
	Chip,
	Stack,
	CircularProgress,
	Divider,
} from "@mui/material";
import {
	CalendarMonth,
	CheckCircle,
	Sync,
	LinkOff,
	Error as ErrorIcon,
} from "@mui/icons-material";
import { useCalendar } from "../contexts/CalendarContext";

const CalendarConnect = () => {
	const {
		calendarStatus,
		loading,
		connectCalendar,
		disconnectCalendar,
		syncAllTasks,
	} = useCalendar();

	const [syncing, setSyncing] = useState(false);
	const [syncResult, setSyncResult] = useState(null);

	const handleSyncAll = async () => {
		try {
			setSyncing(true);
			setSyncResult(null);
			const result = await syncAllTasks();
			setSyncResult(result);
		} catch (error) {
			setSyncResult({
				successful: 0,
				failed: 1,
				total: 1,
				message: "Sync failed",
			});
		} finally {
			setSyncing(false);
		}
	};

	return (
		<Card elevation={0} sx={{ background: "transparent" }}>
			<CardContent>
				<Stack spacing={3}>
					<Box display="flex" alignItems="center" gap={2}>
						<CalendarMonth fontSize="large" color="primary" />
						<Typography variant="h6">Google Calendar Integration</Typography>
					</Box>

					{calendarStatus.isConnected ? (
						<>
							<Alert severity="success" icon={<CheckCircle />}>
								Calendar connected successfully!
							</Alert>

							<Box>
								<Typography variant="body2" color="text.secondary" gutterBottom>
									Sync Status
								</Typography>
								<Stack
									direction="row"
									spacing={1}
									sx={{ mt: 1, flexWrap: "wrap", gap: 1 }}
								>
									<Chip
										label={`${calendarStatus.syncedTasksCount} Synced`}
										color="success"
										size="small"
									/>
									<Chip
										label={`${calendarStatus.pendingTasksCount} Pending`}
										color="warning"
										size="small"
									/>
									{calendarStatus.failedTasksCount > 0 && (
										<Chip
											label={`${calendarStatus.failedTasksCount} Failed`}
											color="error"
											size="small"
											icon={<ErrorIcon />}
										/>
									)}
								</Stack>
								{calendarStatus.lastSync && (
									<Typography
										variant="caption"
										color="text.secondary"
										sx={{ mt: 1, display: "block" }}
									>
										Last sync:{" "}
										{new Date(calendarStatus.lastSync).toLocaleString()}
									</Typography>
								)}
							</Box>

							{syncResult && (
								<Alert
									severity={syncResult.failed === 0 ? "success" : "warning"}
									onClose={() => setSyncResult(null)}
								>
									Synced {syncResult.successful}/{syncResult.total} tasks
									{syncResult.failed > 0 && ` (${syncResult.failed} failed)`}
								</Alert>
							)}

							<Divider />

							<Stack direction="row" spacing={2}>
								<Button
									variant="contained"
									startIcon={
										syncing ? (
											<CircularProgress size={20} color="inherit" />
										) : (
											<Sync />
										)
									}
									onClick={handleSyncAll}
									disabled={syncing || loading}
								>
									{syncing ? "Syncing..." : "Sync All Tasks"}
								</Button>
								<Button
									variant="outlined"
									color="error"
									startIcon={<LinkOff />}
									onClick={disconnectCalendar}
									disabled={loading}
								>
									Disconnect
								</Button>
							</Stack>
						</>
					) : (
						<>
							<Alert severity="info">
								Connect your Google Calendar to automatically sync your tasks as
								calendar events.
							</Alert>

							<Box>
								<Typography variant="body2" color="text.secondary" gutterBottom>
									Features:
								</Typography>
								<ul style={{ margin: "8px 0", paddingLeft: "20px" }}>
									<li>
										<Typography variant="body2">
											Automatically create calendar events from tasks
										</Typography>
									</li>
									<li>
										<Typography variant="body2">
											Keep tasks synced with your Google Calendar
										</Typography>
									</li>
									<li>
										<Typography variant="body2">
											View tasks across all your devices
										</Typography>
									</li>
								</ul>
							</Box>

							<Button
								variant="contained"
								startIcon={
									loading ? (
										<CircularProgress size={20} color="inherit" />
									) : (
										<CalendarMonth />
									)
								}
								onClick={connectCalendar}
								disabled={loading}
								fullWidth
							>
								{loading ? "Connecting..." : "Connect Google Calendar"}
							</Button>
						</>
					)}
				</Stack>
			</CardContent>
		</Card>
	);
};

export default CalendarConnect;
