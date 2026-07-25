import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import {
    createTask,
    getTasks,
    updateTaskStatus,
} from "../features/task/taskApi";
import type { TaskResponse, TaskStatus } from "../features/task/taskTypes";
import { getWorkspaceMembers } from "../features/workspace/workspaceMemberApi";
import type { WorkspaceMemberResponse } from "../features/workspace/workspaceMemberTypes";
import type { PageResponse } from "../types/api";
import { formatDate } from "../utils/dateFormat";
import { getTaskStatusLabel } from "../utils/labelFormat";

function TaskPage() {
    const navigate = useNavigate();
    const { workspaceId, projectId } = useParams();

    const parsedWorkspaceId = Number(workspaceId);
    const parsedProjectId = Number(projectId);

    const [taskPage, setTaskPage] = useState<PageResponse<TaskResponse> | null>(
        null
    );
    const [members, setMembers] = useState<WorkspaceMemberResponse[]>([]);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [assigneeId, setAssigneeId] = useState<number | "">("");
    const [dueDate, setDueDate] = useState("");

    const [statusFilter, setStatusFilter] = useState<TaskStatus | "">("");
    const [assigneeFilter, setAssigneeFilter] = useState<number | "">("");
    const [keyword, setKeyword] = useState("");

    const [page, setPage] = useState(0);
    const size = 10;

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const validateParams = () => {
        if (!parsedWorkspaceId || !parsedProjectId) {
            alert("요청 경로가 올바르지 않습니다.");
            navigate("/workspaces");
            return false;
        }

        return true;
    };

    const fetchTasks = async (targetPage = page) => {
        if (!validateParams()) {
            return;
        }

        try {
            setIsLoading(true);

            const response = await getTasks(parsedWorkspaceId, parsedProjectId, {
                status: statusFilter,
                assigneeId: assigneeFilter,
                keyword,
                page: targetPage,
                size,
            });

            setTaskPage(response.data);
            setPage(targetPage);
        } catch (error) {
            console.error("태스크 목록 조회 실패:", error);
            alert("태스크 목록 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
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

    const handleCreateTask = async () => {
        if (!validateParams()) {
            return;
        }

        if (!title.trim()) {
            alert("태스크 제목을 입력해주세요.");
            return;
        }

        try {
            setIsCreating(true);

            await createTask(parsedWorkspaceId, parsedProjectId, {
                title,
                description,
                assigneeId: assigneeId === "" ? null : assigneeId,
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

    const handleUpdateStatus = async (taskId: number, status: TaskStatus) => {
        if (!validateParams()) {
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

    const getStatusClassName = (status: TaskStatus) => {
        if (status === "TODO") {
            return "bg-slate-100 text-slate-700";
        }

        if (status === "IN_PROGRESS") {
            return "bg-blue-100 text-blue-700";
        }

        if (status === "DONE") {
            return "bg-emerald-100 text-emerald-700";
        }

        return "bg-slate-100 text-slate-700";
    };

    useEffect(() => {
        void fetchTasks(0);
        void fetchWorkspaceMembers();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workspaceId, projectId]);

    return (
        <PageLayout
            subtitle={`Workspace #${parsedWorkspaceId} / Project #${parsedProjectId} / Task`}
            actions={[
                {
                    label: "프로젝트 목록",
                    path: `/workspaces/${parsedWorkspaceId}/projects`,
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
            <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-[360px_1fr]">
                <aside className="rounded-2xl bg-white p-6 shadow">
                    <h2 className="text-lg font-bold text-slate-900">태스크 생성</h2>

                    <div className="mt-5 flex flex-col gap-4">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            제목
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                type="text"
                                value={title}
                                onChange={(event) => setTitle(event.target.value)}
                                placeholder="예: 로그인 API 연동"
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
                                onChange={(event) =>
                                    setAssigneeId(
                                        event.target.value === "" ? "" : Number(event.target.value)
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
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">태스크 목록</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                현재 프로젝트의 태스크를 조회하고 관리합니다.
                            </p>
                        </div>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => {
                                void fetchTasks(page);
                            }}
                        >
                            새로고침
                        </button>
                    </div>

                    <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            상태
                            <select
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(event.target.value as TaskStatus | "")
                                }
                            >
                                <option value="">전체 상태</option>
                                <option value="TODO">할 일</option>
                                <option value="IN_PROGRESS">진행 중</option>
                                <option value="DONE">완료</option>
                            </select>
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            담당자
                            <select
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={assigneeFilter}
                                onChange={(event) =>
                                    setAssigneeFilter(
                                        event.target.value === "" ? "" : Number(event.target.value)
                                    )
                                }
                            >
                                <option value="">전체 담당자</option>
                                {members.map((member) => (
                                    <option key={member.userId} value={member.userId}>
                                        {member.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            검색어
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                type="text"
                                value={keyword}
                                onChange={(event) => setKeyword(event.target.value)}
                                placeholder="제목 또는 설명 검색"
                            />
                        </label>
                    </div>

                    <div className="mt-4 flex justify-end">
                        <button
                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                            type="button"
                            onClick={() => {
                                void fetchTasks(0);
                            }}
                        >
                            검색
                        </button>
                    </div>

                    <div className="mt-6">
                        {isLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                불러오는 중...
                            </div>
                        ) : !taskPage || taskPage.content.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 생성된 태스크가 없습니다.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {taskPage.content.map((task) => (
                                    <article
                                        key={task.taskId}
                                        className="rounded-xl border border-slate-200 p-5 hover:border-slate-400"
                                    >
                                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                          <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClassName(
                                  task.status
                              )}`}
                          >
                            {getTaskStatusLabel(task.status)}
                          </span>

                                                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                            태스크 #{task.taskId}
                          </span>
                                                </div>

                                                <h3 className="mt-3 text-lg font-bold text-slate-900">
                                                    {task.title}
                                                </h3>

                                                <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                    {task.description || "설명이 없습니다."}
                                                </p>

                                                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                                                    <span>담당자 {getMemberName(task.assigneeId)}</span>
                                                    <span>생성자 {getMemberName(task.creatorId)}</span>
                                                    <span>마감일 {formatDate(task.dueDate)}</span>
                                                </div>
                                            </div>

                                            <div className="flex min-w-40 flex-col gap-2">
                                                <select
                                                    className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                                    value={task.status}
                                                    onChange={(event) => {
                                                        void handleUpdateStatus(
                                                            task.taskId,
                                                            event.target.value as TaskStatus
                                                        );
                                                    }}
                                                >
                                                    <option value="TODO">할 일</option>
                                                    <option value="IN_PROGRESS">진행 중</option>
                                                    <option value="DONE">완료</option>
                                                </select>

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
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>

                    {taskPage && taskPage.totalPages > 1 && (
                        <div className="mt-6 flex items-center justify-center gap-3">
                            <button
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                                type="button"
                                disabled={taskPage.first}
                                onClick={() => {
                                    void fetchTasks(page - 1);
                                }}
                            >
                                이전
                            </button>

                            <span className="text-sm font-semibold text-slate-600">
                {taskPage.page + 1} / {taskPage.totalPages}
              </span>

                            <button
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
                                type="button"
                                disabled={taskPage.last}
                                onClick={() => {
                                    void fetchTasks(page + 1);
                                }}
                            >
                                다음
                            </button>
                        </div>
                    )}
                </section>
            </section>
        </PageLayout>
    );
}

export default TaskPage;