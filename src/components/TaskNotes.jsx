import { useEffect, useState } from "react";
import {
	Box,
	Typography,
	TextField,
	Button,
	IconButton,
	Paper,
	Divider,
	Alert,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import axios from "axios";
import { theme } from "../theme";

function TaskNotes({ taskId }) {
	const [notes, setNotes] = useState([]);
	const [newNote, setNewNote] = useState("");
	const [editingNote, setEditingNote] = useState(null);
	const [editContent, setEditContent] = useState("");
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState("");

	useEffect(() => {
		if (taskId) {
			fetchNotes();
		}
	}, [taskId]);

	const fetchNotes = async () => {
		try {
			const response = await axios.get(
				`https://localhost:7081/api/tasks/${taskId}/notes`
			);
			setNotes(response.data);
		} catch (err) {
			if (err.response?.status !== 404) {
				setError("Failed to load notes.");
			}
		}
	};

	const handleAddNote = async () => {
		if (!newNote.trim()) return;

		try {
			setLoading(true);
			setError("");

			await axios.post(`https://localhost:7081/api/tasks/${taskId}/notes`, {
				content: newNote,
			});

			setNewNote("");
			fetchNotes();
		} catch (err) {
			console.error("Error adding note:", err);
			setError("Failed to add note.");
		} finally {
			setLoading(false);
		}
	};

    const handleEditNote = async (noteId) => {
        if (!editContent.trim()) return;

        try {
            setLoading(true);
            setError('');

            await axios.put(`https://localhost:7081/api/tasks/${taskId}/notes/${noteId}`, {
                content: editContent
            });

            setEditingNote(null);
            setEditContent('');
            fetchNotes();
        } catch (err) {
            console.error('Error updating note:', err);
            if (err.response?.status === 400) {
                setError('Note can only be edited within 1 hour of creation');
            } else {
                setError('Failed to update note');
            }
        } finally {
            setLoading(false);
        }
    };

	const handleDeleteNote = async (noteId) => {
		if (!window.confirm("Delete this note?")) return;

		try {
			await axios.delete(
				`https://localhost:7081/api/tasks/${taskId}/notes/${noteId}`
			);
			fetchNotes();
		} catch (err) {
			console.error("Error deleting note:", err);
			setError("Failed to delete note.");
		}
	};

	const formatDate = (dateString) => {
		const date = new Date(dateString);
		return date.toLocaleDateString("en-PH", {
			month: "short",
			day: "numeric",
			hour: "numeric",
			minute: "2-digit",
		});
	};

	const canEdit = (createdAt) => {
		const created = new Date(createdAt);
		const now = new Date();
		const hoursDiff = (now - created) / (1000 * 60 * 60);
		return hoursDiff < 1;
	};

	return (
		<Box sx={{ mt: 3 }}>
			<Divider sx={{ mb: 2 }} />
			<Typography
				variant="h6"
				gutterBottom
				sx={{ display: "flex", alignItems: "center", gap: 1 }}
			>
				📝 Notes
			</Typography>
			{error && (
				<Alert severity="error" sx={{ mb: 2 }} onClose={() => setError("")}>
					{error}
				</Alert>
			)}
			<Box sx={{ mb: 2, maxHeight: 300, overflowY: "auto" }}>
				{notes.length === 0 ? (
					<Typography
						variant="body2"
						color="text.secondary"
						sx={{ py: 2, textAlign: "center" }}
					>
						No notes yet. Add one below!
					</Typography>
				) : (
					notes.map((note) => (
						<Paper
							key={note.id}
							elevation={0}
							sx={{
								p: 2,
								mb: 1,
								bgcolor: "#f5f5f5",
								border: "1ps solid #e0e0e0",
							}}
						>
							{editingNote === note.id ? (
								<Box>
									<TextField
										fullWidth
										multiline
										rows={2}
										value={editContent}
										onChange={(e) => setEditContent(e.target.value)}
										autoFocus
									/>
									<Box sx={{ mt: 1, display: "flex", gap: 1 }}>
										<Button
											size="small"
											variant="contained"
											onClick={() => handleEditNote(note.id)}
											disabled={loading}
										>
											Save
										</Button>
										<Button
											size="small"
											onClick={() => {
												setEditingNote(null);
												setEditContent("");
											}}
										>
											Cancel
										</Button>
									</Box>
								</Box>
							) : (
								<Box>
									<Typography
										variant="body2"
										sx={{ mb: 1, whiteSpace: "pre-wrap" }}
									>
										{note.content}
									</Typography>
									<Box
										sx={{
											display: "flex",
											justifyContent: "space-between",
											alignItems: "center",
										}}
									>
										<Typography variant="caption" color="text.secondary">
											{formatDate(note.createdAt)}
											{note.updatedAt &&
												note.updatedAt !== note.createdAt &&
												" (edited)"}
										</Typography>
										<Box>
											{canEdit(note.createdAt) && (
												<IconButton
													size="small"
													onClick={() => {
														setEditingNote(note.id);
														setEditContent(note.content);
													}}
												>
													<EditIcon fontSize="small" />
												</IconButton>
											)}
											<IconButton
												size="small"
												onClick={() => handleDeleteNote(note.id)}
												color="error"
											>
												<DeleteIcon fontSize="small" />
											</IconButton>
										</Box>
									</Box>
								</Box>
							)}
						</Paper>
                    ))
				)}
			</Box>
			<Box>
				<TextField
					fullWidth
					multiline
					rows={2}
					placeholder="Add a note..."
					value={newNote}
					onChange={(e) => setNewNote(e.target.value)}
					disabled={loading}
				/>
				<Button
					variant="contained"
					onClick={handleAddNote}
					disabled={loading || !newNote.trim()}
					sx={{ mt: 1 }}
				>
					Add Note
				</Button>
			</Box>
		</Box>
	);
}

export default TaskNotes;
