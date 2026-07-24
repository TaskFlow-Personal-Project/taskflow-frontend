import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    createTask,
    getTasks,
    updateTaskStatus,
} from "../features/task/taskApi";
import type {
    TaskResponse,
    TaskSearchParams,
    TaskStatus,
} from "../features/task/taskTypes";
import { getWorkspaceMembers } from "../features/workspace/workspaceMemberApi";
import type { WorkspaceMemberResponse } from "../features/workspace/workspaceMemberTypes";
import { useAuthStore } from "../stores/authStore";

function TaskPage() {
    const navigate = useNavigate();
    const { workspaceId, projectId } = useParams();

    const clearTokens = useAuthStore((state) => state.clearTokens);

    const parsedWorkspaceId = Number(workspaceId);
    const parsedProjectId = Number(projectId);

    const [tasks, setTasks] = useState<TaskResponse[]>([]);
    const [members, setMembers] = useState<WorkspaceMemberResponse[]>([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [assigneeId, setAssigneeId] = useState("");
    const [dueDate, setDueDate] = useState("");

    const [statusFilter, setStatusFilter] = useState<TaskStatus | "">("");
    const [keyword, setKeyword] = useState("");

    const [page, setPage] = useState(0);
    const [size] = useState(10);
    const [totalPages, setTotalPages] = useState(0);
    const [totalElements, setTotalElements] = useState(0);

    const [isLoading, setIsLoading] = useState(false);
    const [isMemberLoading, setIsMemberLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const validateRouteParams = () => {
        if (!parsedWorkspaceId || !parsedProjectId) {
            alert("워크스페이스 또는 프로젝트 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return false;
        }

        return true;
    };

    const fetchMembers = async () => {
        if (!parsedWorkspaceId) {
            return;
        }

        try {
            setIsMemberLoading(true);

            const response = await getWorkspaceMembers(parsedWorkspaceId);

            setMembers(response.data);
        } catch (error) {
            console.error("워크스페이스 멤버 목록 조회 실패:", error);
            alert("워크스페이스 멤버 목록 조회에 실패했습니다.");
        } finally {
            setIsMemberLoading(false);
        }
    };

    const fetchTasks = async (targetPage = page) => {
        if (!validateRouteParams()) {
            return;
        }

        try {
            setIsLoading(true);

            const params: TaskSearchParams = {
                page: targetPage,
                size,
                keyword,
            };

            if (statusFilter) {
                params.status = statusFilter;
            }

            const response = await getTasks(
                parsedWorkspaceId,
                parsedProjectId,
                params
            );

            setTasks(response.data.content);
            setPage(response.data.page);
            setTotalPages(response.data.totalPages);
            setTotalElements(response.data.totalElements);
        } catch (error) {
            console.error("태스크 목록 조회 실패:", error);
            alert("태스크 목록 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateTask = async () => {
        if (!title.trim()) {
            alert("태스크 제목을 입력해주세요.");
            return;
        }

        if (!validateRouteParams()) {
            return;
        }

        const parsedAssigneeId = assigneeId ? Number(assigneeId) : null;

        try {
            setIsCreating(true);

            await createTask(parsedWorkspaceId, parsedProjectId, {
                title,
                description,
                assigneeId: parsedAssigneeId,
                dueDate: dueDate || null,
            });

            setTitle("");
            setDescription("");
            setAssigneeId("");
            setDueDate("");

            await fetchTasks(0);
        } catch (error) {
            console.error("태스크 생성 실패:", error);
            alert("태스크 생성에 실패했습니다.");
        } finally {
            setIsCreating(false);
        }
    };

    const handleUpdateStatus = async (
        taskId: number,
        status: TaskStatus
    ) => {
        if (!validateRouteParams()) {
            return;
        }

        try {
            await updateTaskStatus(parsedWorkspaceId, parsedProjectId, taskId, {
                status,
            });

            await fetchTasks(page);
        } catch (error) {
            console.error("태스크 상태 변경 실패:", error);
            alert("태스크 상태 변경에 실패했습니다.");
        }
    };

    const handleSearch = async () => {
        await fetchTasks(0);
    };

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    const getStatusBadgeClassName = (status: TaskStatus) => {
        if (status === "TODO") {
            return "bg-slate-100 text-slate-700";
        }

        if (status === "IN_PROGRESS") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-emerald-100 text-emerald-700";
    };

    const getAssigneeLabel = (targetAssigneeId: number | null) => {
        if (!targetAssigneeId) {
            return "담당자 없음";
        }

        const member = members.find(
            (workspaceMember) => workspaceMember.userId === targetAssigneeId
        );

        if (!member) {
            return `담당자 #${targetAssigneeId}`;
        }

        return `${member.name} (${member.email})`;
    };

    useEffect(() => {
        fetchMembers();
        fetchTasks(0);
    }, [workspaceId, projectId]);

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">TaskFlow</h1>
                        <p className="text-sm text-slate-500">
                            Workspace #{parsedWorkspaceId} / Project #{parsedProjectId} / Task
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() =>
                                navigate(`/workspaces/${parsedWorkspaceId}/projects`)
                            }
                        >
                            프로젝트
                        </button>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => navigate("/workspaces")}
                        >
                            워크스페이스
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

            <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-[360px_1fr]">
                <aside className="rounded-2xl bg-white p-6 shadow">
                    <h2 className="text-lg font-bold text-slate-900">
                        태스크 생성
                    </h2>

                    <div className="mt-5 flex flex-col gap-4">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            제목
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                type="text"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                placeholder="예: 로그인 화면 구현"
                            />
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            설명
                            <textarea
                                className="min-h-28 resize-none rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={description}
                                onChange={(event) => setDescription(event.target.value)}
                                placeholder="태스크 설명을 입력하세요."
                            />
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            담당자
                            <select
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={assigneeId}
                                onChange={(event) => setAssigneeId(event.target.value)}
                                disabled={isMemberLoading}
                            >
                                <option value="">
                                    {isMemberLoading ? "멤버 불러오는 중..." : "담당자 없음"}
                                </option>

                                {members.map((member) => (
                                    <option key={member.userId} value={member.userId}>
                                        {member.name} / {member.email} / {member.role}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            마감일
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                type="date"
                                value={dueDate}
                                onChange={(event) => setDueDate(event.target.value)}
                            />
                        </label>

                        <button
                            className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                            type="button"
                            onClick={handleCreateTask}
                            disabled={isCreating}
                        >
                            {isCreating ? "생성 중..." : "태스크 생성"}
                        </button>
                    </div>
                </aside>

                <section className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                태스크 목록
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                총 {totalElements}개의 태스크가 있습니다.
                            </p>
                        </div>

                        <div className="flex flex-col gap-3 md:flex-row">
                            <select
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value as TaskStatus | "")
                                }
                            >
                                <option value="">전체 상태</option>
                                <option value="TODO">TODO</option>
                                <option value="IN_PROGRESS">IN_PROGRESS</option>
                                <option value="DONE">DONE</option>
                            </select>

                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                type="text"
                                value={keyword}
                                onChange={(event) => setKeyword(event.target.value)}
                                placeholder="제목/설명 검색"
                            />

                            <button
                                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                type="button"
                                onClick={handleSearch}
                            >
                                검색
                            </button>
                        </div>
                    </div>

                    <div className="mt-6">
                        {isLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                불러오는 중...
                            </div>
                        ) : tasks.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 생성된 태스크가 없습니다.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {tasks.map((task) => (
                                    <article
                                        key={task.taskId}
                                        className="rounded-xl border border-slate-200 p-5 hover:border-slate-400"
                                    >
                                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <h3 className="text-base font-bold text-slate-900">
                                                        {task.title}
                                                    </h3>

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusBadgeClassName(
                                                            task.status
                                                        )}`}
                                                    >
                            {task.status}
                          </span>
                                                </div>

                                                <p className="mt-2 text-sm text-slate-500">
                                                    {task.description || "설명이 없습니다."}
                                                </p>

                                                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                                                    <span>Task #{task.taskId}</span>
                                                    <span>Creator #{task.creatorId}</span>
                                                    <span>{getAssigneeLabel(task.assigneeId)}</span>
                                                    <span>
                            Due {task.dueDate ? task.dueDate : "없음"}
                          </span>
                                                    <span>Version {task.version}</span>
                                                </div>

                                                <div className="mt-4 flex flex-wrap gap-2">
                                                    <button
                                                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                        type="button"
                                                        onClick={() =>
                                                            navigate(
                                                                `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks/${task.taskId}/detail`
                                                            )
                                                        }
                                                    >
                                                        상세 보기
                                                    </button>

                                                    <button
                                                        className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                        type="button"
                                                        onClick={() =>
                                                            navigate(
                                                                `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks/${task.taskId}/comments`
                                                            )
                                                        }
                                                    >
                                                        댓글 보기
                                                    </button>
                                                </div>
                                            </div>

                                            <div className="flex min-w-40 flex-col gap-2">
                                                <button
                                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                    type="button"
                                                    onClick={() =>
                                                        handleUpdateStatus(task.taskId, "TODO")
                                                    }
                                                >
                                                    TODO
                                                </button>

                                                <button
                                                    className="rounded-lg border border-blue-300 px-3 py-2 text-sm font-semibold text-blue-700 hover:bg-blue-50"
                                                    type="button"
                                                    onClick={() =>
                                                        handleUpdateStatus(task.taskId, "IN_PROGRESS")
                                                    }
                                                >
                                                    IN_PROGRESS
                                                </button>

                                                <button
                                                    className="rounded-lg border border-emerald-300 px-3 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50"
                                                    type="button"
                                                    onClick={() =>
                                                        handleUpdateStatus(task.taskId, "DONE")
                                                    }
                                                >
                                                    DONE
                                                </button>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t pt-4">
                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                            type="button"
                            disabled={page <= 0}
                            onClick={() => fetchTasks(page - 1)}
                        >
                            이전
                        </button>

                        <span className="text-sm text-slate-500">
              {totalPages === 0 ? 0 : page + 1} / {totalPages}
            </span>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40"
                            type="button"
                            disabled={page + 1 >= totalPages}
                            onClick={() => fetchTasks(page + 1)}
                        >
                            다음
                        </button>
                    </div>
                </section>
            </section>
        </main>
    );
}

export default TaskPage;