import { Navigate, Route, Routes } from "react-router-dom";
import CommentPage from "../pages/CommentPage";
import DashboardPage from "../pages/DashboardPage";
import LoginPage from "../pages/LoginPage";
import NotificationPage from "../pages/NotificationPage";
import ProjectPage from "../pages/ProjectPage";
import SignupPage from "../pages/SignupPage";
import TaskDetailPage from "../pages/TaskDetailPage";
import TaskPage from "../pages/TaskPage";
import WorkspacePage from "../pages/WorkspacePage";
import { useAuthStore } from "../stores/authStore";

function AppRouter() {
    const accessToken = useAuthStore((state) => state.accessToken);

    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route
                path="/dashboard"
                element={
                    accessToken ? <DashboardPage /> : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/workspaces"
                element={
                    accessToken ? <WorkspacePage /> : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects"
                element={
                    accessToken ? <ProjectPage /> : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects/:projectId/tasks"
                element={accessToken ? <TaskPage /> : <Navigate to="/login" replace />}
            />

            <Route
                path="/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/detail"
                element={
                    accessToken ? <TaskDetailPage /> : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments"
                element={
                    accessToken ? <CommentPage /> : <Navigate to="/login" replace />
                }
            />

            <Route
                path="/notifications"
                element={
                    accessToken ? <NotificationPage /> : <Navigate to="/login" replace />
                }
            />
        </Routes>
    );
}

export default AppRouter;