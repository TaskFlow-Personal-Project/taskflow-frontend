import { useEffect, useState } from "react";
import type { ChangeEvent } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import { useAuthStore } from "../stores/authStore";
import { deleteTask, getTask, updateTask } from "../features/task/taskApi";
import type { TaskResponse } from "../features/task/taskTypes";
import {
    getTaskFileDownloadUrl,
    getTaskFiles,
    uploadTaskFiles,
} from "../features/taskFile/taskFileApi";
import type { TaskFileResponse } from "../features/taskFile/taskFileTypes";
import { getWorkspaceMembers } from "../features/workspace/workspaceMemberApi";
import type { WorkspaceMemberResponse } from "../features/workspace/workspaceMemberTypes";
import { formatDate, formatDateTime } from "../utils/dateFormat";
import { getTaskStatusLabel } from "../utils/labelFormat";

function TaskDetailPage() {
    const navigate = useNavigate();
    const { workspaceId, projectId, taskId } = useParams();

    const accessToken = useAuthStore((state) => state.accessToken);

    const parsedWorkspaceId = Number(workspaceId);
    const parsedProjectId = Number(projectId);
    const parsedTaskId = Number(taskId);

    const [task, setTask] = useState<TaskResponse | null>(null);
    const [files, setFiles] = useState<TaskFileResponse[]>([]);
    const [members, setMembers] = useState<WorkspaceMemberResponse[]>([]);

    const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

    const [isTaskLoading, setIsTaskLoading] = useState(false);
    const [isFileLoading, setIsFileLoading] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editAssigneeId, setEditAssigneeId] = useState<number | "">("");
    const [editDueDate, setEditDueDate] = useState("");

    const validateParams = () => {
        if (!parsedWorkspaceId || !parsedProjectId || !parsedTaskId) {
            alert("요청 경로가 올바르지 않습니다.");
            navigate("/workspaces");
            return false;
        }

        return true;
    };

    const fetchTask = async () => {
        if (!validateParams()) {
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
        if (!validateParams()) {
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

    const fetchWorkspaceMembers = async () => {
        if (!parsedWorkspaceId) {
            return;
        }

        try {
            const response = await getWorkspaceMembers(parsedWorkspaceId);

            setMembers(response.data);
        } catch (error) {
            console.error("워크스페이스 멤버 조회 실패:", error);
            setMembers([]);
        }
    };

    const getMemberName = (userId: number | null) => {
        if (userId === null) {
            return "미지정";
        }

        const member = members.find((item) => item.userId === userId);

        if (!member) {
            return `사용자 #${userId}`;
        }

        return member.name;
    };

    const handleStartEdit = () => {
        if (!task) {
            return;
        }

        setEditTitle(task.title);
        setEditDescription(task.description);
        setEditAssigneeId(task.assigneeId ?? "");
        setEditDueDate(task.dueDate ?? "");
        setIsEditing(true);
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        setEditTitle("");
        setEditDescription("");
        setEditAssigneeId("");
        setEditDueDate("");
    };

    const handleUpdateTask = async () => {
        if (!validateParams()) {
            return;
        }

        if (!editTitle.trim()) {
            alert("태스크 제목을 입력해주세요.");
            return;
        }

        try {
            setIsUpdating(true);

            const response = await updateTask(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId,
                {
                    title: editTitle,
                    description: editDescription,
                    assigneeId: editAssigneeId === "" ? null : editAssigneeId,
                    dueDate: editDueDate || null,
                }
            );

            setTask(response.data);
            setIsEditing(false);
            alert("태스크가 수정되었습니다.");
        } catch (error) {
            console.error("태스크 수정 실패:", error);
            alert("태스크 수정에 실패했습니다.");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleDeleteTask = async () => {
        if (!validateParams()) {
            return;
        }

        const confirmed = window.confirm("태스크를 삭제하시겠습니까?");

        if (!confirmed) {
            return;
        }

        try {
            setIsDeleting(true);

            await deleteTask(parsedWorkspaceId, parsedProjectId, parsedTaskId);

            alert("태스크가 삭제되었습니다.");
            navigate(`/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks`);
        } catch (error) {
            console.error("태스크 삭제 실패:", error);
            alert("태스크 삭제에 실패했습니다.");
        } finally {
            setIsDeleting(false);
        }
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const fileList = event.target.files;

        if (!fileList) {
            return;
        }

        setSelectedFiles(Array.from(fileList));
    };

    const handleUploadFiles = async () => {
        if (!validateParams()) {
            return;
        }

        if (selectedFiles.length === 0) {
            alert("업로드할 파일을 선택해주세요.");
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
            await fetchFiles();
        } catch (error) {
            console.error("파일 업로드 실패:", error);
            alert("파일 업로드에 실패했습니다.");
        } finally {
            setIsUploading(false);
        }
    };

    const handleDownload = async (file: TaskFileResponse) => {
        if (!validateParams()) {
            return;
        }

        if (!accessToken) {
            alert("로그인이 필요합니다.");
            navigate("/login");
            return;
        }

        const downloadUrl = getTaskFileDownloadUrl(
            parsedWorkspaceId,
            parsedProjectId,
            parsedTaskId,
            file.fileId
        );

        try {
            const response = await fetch(downloadUrl, {
                headers: {
                    Authorization: `Bearer ${accessToken}`,
                },
            });

            if (!response.ok) {
                alert("파일 다운로드에 실패했습니다.");
                return;
            }

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const anchor = document.createElement("a");
            anchor.href = url;
            anchor.download = file.originalFileName;
            document.body.appendChild(anchor);
            anchor.click();

            anchor.remove();
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("파일 다운로드 실패:", error);
            alert("파일 다운로드에 실패했습니다.");
        }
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
        void fetchTask();
        void fetchFiles();
        void fetchWorkspaceMembers();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workspaceId, projectId, taskId]);

    return (
        <PageLayout
            subtitle={`Workspace #${parsedWorkspaceId} / Project #${parsedProjectId} / Task #${parsedTaskId}`}
            actions={[
                {
                    label: "태스크 목록",
                    path: `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks`,
                },
                {
                    label: "댓글",
                    path: `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks/${parsedTaskId}/comments`,
                },
                {
                    label: "알림",
                    path: "/notifications",
                },
                {
                    label: "대시보드",
                    path: "/dashboard",
                },
            ]}
        >
            <section className="mx-auto max-w-6xl px-6 py-8">
                <article className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">태스크 상세</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                태스크의 기본 정보와 첨부 파일을 확인합니다.
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <button
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                type="button"
                                onClick={() => {
                                    void fetchTask();
                                    void fetchFiles();
                                    void fetchWorkspaceMembers();
                                }}
                            >
                                새로고침
                            </button>

                            {!isEditing && task && (
                                <>
                                    <button
                                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                        type="button"
                                        onClick={handleStartEdit}
                                    >
                                        수정
                                    </button>

                                    <button
                                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:bg-red-300"
                                        type="button"
                                        onClick={() => {
                                            void handleDeleteTask();
                                        }}
                                        disabled={isDeleting}
                                    >
                                        {isDeleting ? "삭제 중..." : "삭제"}
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {isTaskLoading ? (
                        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                            태스크 정보를 불러오는 중...
                        </div>
                    ) : !task ? (
                        <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                            태스크 정보가 없습니다.
                        </div>
                    ) : isEditing ? (
                        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5">
                            <h3 className="text-lg font-bold text-slate-900">태스크 수정</h3>

                            <div className="mt-5 flex flex-col gap-4">
                                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                                    제목
                                    <input
                                        className="rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-slate-900"
                                        type="text"
                                        value={editTitle}
                                        onChange={(event) => setEditTitle(event.target.value)}
                                        placeholder="태스크 제목을 입력하세요."
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                                    설명
                                    <textarea
                                        className="min-h-32 resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-slate-900"
                                        value={editDescription}
                                        onChange={(event) => setEditDescription(event.target.value)}
                                        placeholder="태스크 설명을 입력하세요."
                                    />
                                </label>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                                        담당자
                                        <select
                                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-slate-900"
                                            value={editAssigneeId}
                                            onChange={(event) =>
                                                setEditAssigneeId(
                                                    event.target.value === ""
                                                        ? ""
                                                        : Number(event.target.value)
                                                )
                                            }
                                        >
                                            <option value="">미지정</option>
                                            {members.map((member) => (
                                                <option key={member.userId} value={member.userId}>
                                                    {member.name} ({member.email})
                                                </option>
                                            ))}
                                        </select>
                                    </label>

                                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                                        마감일
                                        <input
                                            className="rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-slate-900"
                                            type="date"
                                            value={editDueDate}
                                            onChange={(event) => setEditDueDate(event.target.value)}
                                        />
                                    </label>
                                </div>

                                <div className="flex justify-end gap-2">
                                    <button
                                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                        type="button"
                                        onClick={handleCancelEdit}
                                        disabled={isUpdating}
                                    >
                                        취소
                                    </button>

                                    <button
                                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                                        type="button"
                                        onClick={() => {
                                            void handleUpdateTask();
                                        }}
                                        disabled={isUpdating}
                                    >
                                        {isUpdating ? "저장 중..." : "저장"}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-8">
                            <h3 className="text-2xl font-bold text-slate-900">
                                {task.title}
                            </h3>

                            <p className="mt-4 whitespace-pre-wrap text-slate-600">
                                {task.description || "설명이 없습니다."}
                            </p>

                            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="rounded-xl bg-slate-50 p-5">
                                    <p className="text-sm font-semibold text-slate-500">상태</p>
                                    <p className="mt-3 text-xl font-bold text-slate-900">
                                        {getTaskStatusLabel(task.status)}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-50 p-5">
                                    <p className="text-sm font-semibold text-slate-500">마감일</p>
                                    <p className="mt-3 text-xl font-bold text-slate-900">
                                        {formatDate(task.dueDate)}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-50 p-5">
                                    <p className="text-sm font-semibold text-slate-500">생성자</p>
                                    <p className="mt-3 text-xl font-bold text-slate-900">
                                        {getMemberName(task.creatorId)}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-50 p-5">
                                    <p className="text-sm font-semibold text-slate-500">담당자</p>
                                    <p className="mt-3 text-xl font-bold text-slate-900">
                                        {getMemberName(task.assigneeId)}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-50 p-5">
                                    <p className="text-sm font-semibold text-slate-500">
                                        프로젝트
                                    </p>
                                    <p className="mt-3 text-xl font-bold text-slate-900">
                                        프로젝트 #{task.projectId}
                                    </p>
                                </div>

                                <div className="rounded-xl bg-slate-50 p-5">
                                    <p className="text-sm font-semibold text-slate-500">버전</p>
                                    <p className="mt-3 text-xl font-bold text-slate-900">
                                        {task.version}
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </article>

                <article className="mt-6 rounded-2xl bg-white p-6 shadow">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">첨부 파일</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                태스크와 관련된 파일을 업로드하고 다운로드합니다.
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 rounded-xl border border-dashed border-slate-300 p-5">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            파일 선택
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2"
                                type="file"
                                multiple
                                onChange={handleFileChange}
                            />
                        </label>

                        {selectedFiles.length > 0 && (
                            <div className="mt-4 rounded-lg bg-slate-50 p-4">
                                <p className="text-sm font-semibold text-slate-700">
                                    선택된 파일 {selectedFiles.length}개
                                </p>

                                <ul className="mt-2 list-inside list-disc text-sm text-slate-500">
                                    {selectedFiles.map((file) => (
                                        <li key={`${file.name}-${file.size}`}>{file.name}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <button
                            className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                            type="button"
                            onClick={handleUploadFiles}
                            disabled={isUploading}
                        >
                            {isUploading ? "업로드 중..." : "파일 업로드"}
                        </button>
                    </div>

                    <div className="mt-6">
                        {isFileLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                파일 목록을 불러오는 중...
                            </div>
                        ) : files.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 첨부 파일이 없습니다.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-3">
                                {files.map((file) => (
                                    <div
                                        key={file.fileId}
                                        className="flex flex-col gap-4 rounded-xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                                    >
                                        <div>
                                            <p className="font-semibold text-slate-900">
                                                {file.originalFileName}
                                            </p>

                                            <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500">
                                                <span>파일 #{file.fileId}</span>
                                                <span>{file.contentType}</span>
                                                <span>{formatFileSize(file.fileSize)}</span>
                                                <span>업로더 {file.uploaderName}</span>
                                                <span>{formatDateTime(file.createdAt)}</span>
                                            </div>
                                        </div>

                                        <button
                                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                            type="button"
                                            onClick={() => {
                                                void handleDownload(file);
                                            }}
                                        >
                                            다운로드
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </article>
            </section>
        </PageLayout>
    );
}

export default TaskDetailPage;