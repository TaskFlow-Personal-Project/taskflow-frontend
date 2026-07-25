import type { ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "../pages/LoginPage";
import SignupPage from "../pages/SignupPage";
import DashboardPage from "../pages/DashboardPage";
import WorkspacePage from "../pages/WorkspacePage";
import ProjectPage from "../pages/ProjectPage";
import TaskPage from "../pages/TaskPage";
import TaskDetailPage from "../pages/TaskDetailPage";
import CommentPage from "../pages/CommentPage";
import NotificationPage from "../pages/NotificationPage";
import MyPage from "../pages/MyPage";
import { useAuthStore } from "../stores/authStore";

interface ProtectedRouteProps {
    children: ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
    const accessToken = useAuthStore((state) => state.accessToken);

    if (!accessToken) {
        return <Navigate to="/login" replace />;
    }

    return children;
}

function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />

            <Route
                path="/dashboard"
                element={
                    <ProtectedRoute>
                        <DashboardPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/my-page"
                element={
                    <ProtectedRoute>
                        <MyPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/workspaces"
                element={
                    <ProtectedRoute>
                        <WorkspacePage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects"
                element={
                    <ProtectedRoute>
                        <ProjectPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects/:projectId/tasks"
                element={
                    <ProtectedRoute>
                        <TaskPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/detail"
                element={
                    <ProtectedRoute>
                        <TaskDetailPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/workspaces/:workspaceId/projects/:projectId/tasks/:taskId/comments"
                element={
                    <ProtectedRoute>
                        <CommentPage />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/notifications"
                element={
                    <ProtectedRoute>
                        <NotificationPage />
                    </ProtectedRoute>
                }
            />

            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
}

export default AppRouter;