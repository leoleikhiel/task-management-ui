import { useState } from "react";
import { IconButton, Tooltip, CircularProgress } from "@mui/material";
import { CloudSync, CloudDone, CloudOff } from "@mui/icons-material";
import { useCalendar } from "../contexts/CalendarContext";

const TaskSyncButton = ({ task }) => {
	const { syncTask, calendarStatus } = useCalendar();
	const [syncing, setSyncing] = useState(false);

	const handleSync = async (e) => {
		e.stopPropagation();

		try {
			setSyncing(true);
			await syncTask(task.id);
		} catch (error) {
			console.error("Sync failed:", error);
		} finally {
			setSyncing(false);
		}
	};

	if (!calendarStatus.isConnected) {
		return null;
	}

	if (syncing) {
		return (
			<IconButton size="small" disabled>
				<CircularProgress size={20} />
			</IconButton>
		);
	}

	if (task.isSyncedToCalendar) {
		return (
			<Tooltip title="Synced to Google Calendar">
				<IconButton size="small" color="success" onClick={handleSync}>
					<CloudDone />
				</IconButton>
			</Tooltip>
		);
	}

	if (!task.dueDate && !task.scheduledDate) {
		return (
			<Tooltip title="Add a date to sync">
				<IconButton size="small" disabled>
					<CloudOff />
				</IconButton>
			</Tooltip>
		);
	}

	return (
		<Tooltip title="Sync to Google Calendar">
			<IconButton size="small" color="primary" onClick={handleSync}>
				<CloudSync />
			</IconButton>
		</Tooltip>
	);
};

export default TaskSyncButton;
