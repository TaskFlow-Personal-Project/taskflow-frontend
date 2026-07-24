import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTask } from "../features/task/taskApi";
import type { TaskResponse } from "../features/task/taskTypes";
import {
    getTaskFileDownloadUrl,
    getTaskFiles,
    uploadTaskFiles,
} from "../features/taskFile/taskFileApi";
import type { TaskFileResponse } from "../features/taskFile/taskFileTypes";
import { useAuthStore } from "../stores/authStore";

function TaskDetailPage() {
    const navigate = useNavigate();
    const { workspaceId, projectId, taskId } = useParams();

    const accessToken = useAuthStore((state) => state.accessToken);
    const clearTokens = useAuthStore((state) => state.clearTokens);

    const parsedWorkspaceId = Number(workspaceId);
    const parsedProjectId = Number(projectId);
    const parsedTaskId = Number(taskId);

    const [task, setTask] = useState<TaskResponse | null>(null);
    const [files, setFiles] = useState<TaskFileResponse[]>([]);

    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const [isTaskLoading, setIsTaskLoading] = useState(false);
    const [isFileLoading, setIsFileLoading] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    const validateRouteParams = () => {
        if (!parsedWorkspaceId || !parsedProjectId || !parsedTaskId) {
            alert("워크스페이스, 프로젝트 또는 태스크 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return false;
        }

        return true;
    };

    const fetchTask = async () => {
        if (!validateRouteParams()) {
            return;
        }

        try {
            setIsTaskLoading(true);

            const response = await getTask(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId
            );

            setTask(response.data);
        } catch (error) {
            console.error("태스크 상세 조회 실패:", error);
            alert("태스크 상세 조회에 실패했습니다.");
        } finally {
            setIsTaskLoading(false);
        }
    };

    const fetchFiles = async () => {
        if (!validateRouteParams()) {
            return;
        }

        try {
            setIsFileLoading(true);

            const response = await getTaskFiles(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId
            );

            setFiles(response.data);
        } catch (error) {
            console.error("파일 목록 조회 실패:", error);
            alert("파일 목록 조회에 실패했습니다.");
        } finally {
            setIsFileLoading(false);
        }
    };

    const handleFileUpload = async () => {
        if (selectedFiles.length === 0) {
            alert("업로드할 파일을 선택해주세요.");
            return;
        }

        if (!validateRouteParams()) {
            return;
        }

        try {
            setIsUploading(true);

            await uploadTaskFiles(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId,
                selectedFiles
            );

            setSelectedFiles([]);

            const input = document.getElementById(
                "file-input"
            ) as HTMLInputElement | null;

            if (input) {
                input.value = "";
            }

            await fetchFiles();
        } catch (error) {
            console.error("파일 업로드 실패:", error);
            alert("파일 업로드에 실패했습니다.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDownload = async (file: TaskFileResponse) => {
        if (!accessToken) {
            alert("로그인이 필요합니다.");
            navigate("/login");
            return;
        }

        try {
            const downloadUrl = getTaskFileDownloadUrl(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId,
                file.fileId
            );

            const response = await fetch(downloadUrl, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });

            if (!response.ok) {
                throw new Error("파일 다운로드 실패");
            }

            const blob = await response.blob();
            const objectUrl = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = objectUrl;
            link.download = file.originalFileName;
            document.body.appendChild(link);
            link.click();
            link.remove();

            window.URL.revokeObjectURL(objectUrl);
        } catch (error) {
            console.error("파일 다운로드 실패:", error);
            alert("파일 다운로드에 실패했습니다.");
        }
    };

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    const formatFileSize = (fileSize: number) => {
        if (fileSize < 1024) {
            return `${fileSize} B`;
        }

        if (fileSize < 1024 * 1024) {
            return `${(fileSize / 1024).toFixed(1)} KB`;
        }

        return `${(fileSize / 1024 / 1024).toFixed(1)} MB`;
    };

    useEffect(() => {
        fetchTask();
        fetchFiles();
    }, [workspaceId, projectId, taskId]);

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">TaskFlow</h1>
                        <p className="text-sm text-slate-500">
                            Workspace #{parsedWorkspaceId} / Project #{parsedProjectId} / Task #
                            {parsedTaskId}
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() =>
                                navigate(
                                    `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks`
                                )
                            }
                        >
                            태스크
                        </button>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() =>
                                navigate(
                                    `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks/${parsedTaskId}/comments`
                                )
                            }
                        >
                            댓글
                        </button>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => navigate("/notifications")}
                        >
                            알림
                        </button>

                        <button
                            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
                            type="button"
                            onClick={handleLogout}
                        >
                            로그아웃
                        </button>
                    </div>
                </div>
            </header>

            <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-[1fr_420px]">
                <section className="flex flex-col gap-6">
                    <article className="rounded-2xl bg-white p-6 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">
                                    태스크 상세
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    태스크의 기본 정보를 확인합니다.
                                </p>
                            </div>

                            <button
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                type="button"
                                onClick={fetchTask}
                            >
                                새로고침
                            </button>
                        </div>

                        <div className="mt-6">
                            {isTaskLoading ? (
                                <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                    불러오는 중...
                                </div>
                            ) : !task ? (
                                <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                    태스크 정보를 찾을 수 없습니다.
                                </div>
                            ) : (
                                <div className="flex flex-col gap-5">
                                    <div>
                                        <h3 className="text-2xl font-bold text-slate-900">
                                            {task.title}
                                        </h3>

                                        <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                                            {task.description || "설명이 없습니다."}
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                        <div className="rounded-xl bg-slate-50 p-4">
                                            <p className="text-xs font-semibold text-slate-500">
                                                상태
                                            </p>
                                            <p className="mt-1 font-bold text-slate-900">
                                                {task.status}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-4">
                                            <p className="text-xs font-semibold text-slate-500">
                                                마감일
                                            </p>
                                            <p className="mt-1 font-bold text-slate-900">
                                                {task.dueDate || "없음"}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-4">
                                            <p className="text-xs font-semibold text-slate-500">
                                                생성자 ID
                                            </p>
                                            <p className="mt-1 font-bold text-slate-900">
                                                #{task.creatorId}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-4">
                                            <p className="text-xs font-semibold text-slate-500">
                                                담당자 ID
                                            </p>
                                            <p className="mt-1 font-bold text-slate-900">
                                                {task.assigneeId ? `#${task.assigneeId}` : "없음"}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-4">
                                            <p className="text-xs font-semibold text-slate-500">
                                                프로젝트 ID
                                            </p>
                                            <p className="mt-1 font-bold text-slate-900">
                                                #{task.projectId}
                                            </p>
                                        </div>

                                        <div className="rounded-xl bg-slate-50 p-4">
                                            <p className="text-xs font-semibold text-slate-500">
                                                버전
                                            </p>
                                            <p className="mt-1 font-bold text-slate-900">
                                                {task.version}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </article>

                    <article className="rounded-2xl bg-white p-6 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">
                                    첨부 파일 목록
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    태스크에 업로드된 파일을 확인하고 다운로드합니다.
                                </p>
                            </div>

                            <button
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                type="button"
                                onClick={fetchFiles}
                            >
                                새로고침
                            </button>
                        </div>

                        <div className="mt-6">
                            {isFileLoading ? (
                                <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                    불러오는 중...
                                </div>
                            ) : files.length === 0 ? (
                                <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                    아직 업로드된 파일이 없습니다.
                                </div>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    {files.map((file) => (
                                        <article
                                            key={file.fileId}
                                            className="rounded-xl border border-slate-200 p-4"
                                        >
                                            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                                <div>
                                                    <h3 className="font-bold text-slate-900">
                                                        {file.originalFileName}
                                                    </h3>

                                                    <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                                                        <span>File #{file.fileId}</span>
                                                        <span>{file.contentType}</span>
                                                        <span>{formatFileSize(file.fileSize)}</span>
                                                        <span>Uploader {file.uploaderName}</span>
                                                        <span>{file.createdAt}</span>
                                                    </div>
                                                </div>

                                                <button
                                                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                    type="button"
                                                    onClick={() => handleDownload(file)}
                                                >
                                                    다운로드
                                                </button>
                                            </div>
                                        </article>
                                    ))}
                                </div>
                            )}
                        </div>
                    </article>
                </section>

                <aside className="flex flex-col gap-6">
                    <article className="rounded-2xl bg-white p-6 shadow">
                        <h2 className="text-lg font-bold text-slate-900">파일 업로드</h2>

                        <p className="mt-1 text-sm text-slate-500">
                            파일을 1개 또는 여러 개 선택해 업로드할 수 있습니다.
                        </p>

                        <div className="mt-5 flex flex-col gap-4">
                            <input
                                id="file-input"
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                type="file"
                                multiple
                                onChange={(event) =>
                                    setSelectedFiles(Array.from(event.target.files ?? []))
                                }
                            />

                            {selectedFiles.length > 0 && (
                                <div className="rounded-xl bg-slate-50 p-3 text-sm text-slate-600">
                                    선택된 파일 {selectedFiles.length}개
                                </div>
                            )}

                            <button
                                className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                                type="button"
                                onClick={handleFileUpload}
                                disabled={isUploading}
                            >
                                {isUploading ? "업로드 중..." : "파일 업로드"}
                            </button>
                        </div>
                    </article>
                </aside>
            </section>
        </main>
    );
}

export default TaskDetailPage;