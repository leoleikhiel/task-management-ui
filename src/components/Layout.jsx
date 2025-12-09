import {
	AppBar,
	Toolbar,
	Typography,
	Tabs,
	Tab,
	Box,
	Button,
	SpeedDial,
	SpeedDialAction,
	SpeedDialIcon,
	Drawer,
	IconButton,
	List,
	ListItem,
	ListItemButton,
	ListItemText,
	useMediaQuery,
	useTheme,
	Divider,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import LabelIcon from "@mui/icons-material/Label";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import AddIcon from "@mui/icons-material/add";
import { useState } from "react";
import TaskFormModal from "./TaskFormModal";
import ManageCategoriesModal from "./ManageCategoriesModal";
import { theme } from "../theme";

function Layout({ children }) {
	const navigate = useNavigate();
	const location = useLocation();
	const { logout, user } = useAuth();
	const [openCreateModal, setOpenCreateModal] = useState(false);
	const [openCategoriesModal, setOpenCategoriesModal] = useState(false);
	const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

	const muiTheme = useTheme();
	const isMobile = useMediaQuery(muiTheme.breakpoints.down("md"));

	const handleTabChange = (event, newValue) => {
		navigate(newValue);
	};

	return (
		<Box>
			<AppBar
				position="static"
				elevation={0}
				sx={{
					background: theme.gradients.primary,
					borderBottom: "1px solid rgba(255,255,255,0.1)",
				}}
			>
				<Toolbar>
					<Typography
						variant="h6"
						sx={{
							flexGrow: isMobile ? 1 : 0,
							mr: isMobile ? 0 : 4,
							fontWeight: 700,
							letterSpacing: 0.5,
						}}
					>
						📝 Task Manager
					</Typography>
					{!isMobile && (
						<Tabs
							value={
								location.pathname.startsWith("/dashboard")
									? "/dashboard"
									: location.pathname.startsWith("/tasks")
									? "/tasks"
									: location.pathname.startsWith("/calendar")
									? "/calendar"
									: location.pathname.startsWith("/overdue")
									? "/overdue"
									: false
							}
							onChange={handleTabChange}
							textColor="inherit"
							sx={{ flexGrow: 1 }}
						>
							<Tab label="Today" value="/dashboard" />
							<Tab label="All Tasks" value="/tasks" />
							<Tab label="Calendar" value="/calendar" />
							<Tab label="Overdue" value="/overdue" />
						</Tabs>
					)}
					<Typography sx={{ mr: 2 }}>{user?.firstName}</Typography>
					{isMobile ? (
						<IconButton
							color="inherit"
							onClick={() => setMobileMenuOpen(true)}
							edge="end"
						>
							<MenuIcon />
						</IconButton>
					) : (
						<Button color="inherit" onClick={logout}>
							Logout
						</Button>
					)}
				</Toolbar>
			</AppBar>
			<Drawer
				anchor="right"
				open={mobileMenuOpen}
				onClose={() => setMobileMenuOpen(false)}
			>
				<Box sx={{ width: 250, pt: 2 }}>
					<List>
						<ListItem disablePadding>
							<ListItemButton
								selected={location.pathname === "/dashboard"}
								onClick={() => {
									navigate("/dashboard");
									setMobileMenuOpen(false);
								}}
							>
								<ListItemText primary="📌 Today" />
							</ListItemButton>
						</ListItem>
						<ListItem disablePadding>
							<ListItemButton
								selected={location.pathname === "/tasks"}
								onClick={() => {
									navigate("/tasks");
									setMobileMenuOpen(false);
								}}
							>
								<ListItemText primary="📋 All Tasks" />
							</ListItemButton>
						</ListItem>
						<ListItem disablePadding>
							<ListItemButton
								selected={location.pathname === "/calendar"}
								onClick={() => {
									navigate("/calendar");
									setMobileMenuOpen(false);
								}}
							>
								<ListItemText primary="📅 Calendar" />
							</ListItemButton>
						</ListItem>
						<ListItem disablePadding>
							<ListItemButton
								selected={location.pathname === "/overdue"}
								onClick={() => {
									navigate("/overdue");
									setMobileMenuOpen(false);
								}}
							>
								<ListItemText primary="⚠️ Overdue" />
							</ListItemButton>
						</ListItem>
						<Divider sx={{ my: 2 }} />
						<ListItem disablePadding>
							<ListItemButton onClick={logout}>
								<ListItemText primary="Logout" />
							</ListItemButton>
						</ListItem>
					</List>
				</Box>
			</Drawer>
			<Box
				sx={{
					minHeight: "calc(100vh - 64px)",
					background: theme.gradients.background,
					pb: 10,
					position: "relative",
				}}
			>
				{children}
			</Box>
			<SpeedDial
				ariaLabel="Actions"
				sx={{ position: "fixed", bottom: 16, right: 16 }}
				icon={<SpeedDialIcon />}
			>
				<SpeedDialAction
					icon={<AddIcon />}
					tooltipTitle="New Task"
					onClick={() => setOpenCreateModal(true)}
				/>
				<SpeedDialAction
					icon={<LabelIcon />}
					tooltipTitle="Manage Categories"
					onClick={() => setOpenCategoriesModal(true)}
				/>
			</SpeedDial>
			<TaskFormModal
				open={openCreateModal}
				onClose={() => setOpenCreateModal(false)}
				task={null}
			/>
			<ManageCategoriesModal
				open={openCategoriesModal}
				onClose={() => setOpenCategoriesModal(false)}
			/>
		</Box>
	);
}

export default Layout;
