import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import {
    createProject,
    deleteProject,
    getProjects,
    updateProject,
    updateProjectStatus,
} from "../features/project/projectApi";
import type {
    ProjectResponse,
    ProjectStatus,
} from "../features/project/projectTypes";
import { getProjectStatusLabel } from "../utils/labelFormat";

function ProjectPage() {
    const navigate = useNavigate();
    const { workspaceId } = useParams();

    const parsedWorkspaceId = Number(workspaceId);

    const [projects, setProjects] = useState<ProjectResponse[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
    const [editingName, setEditingName] = useState("");
    const [editingDescription, setEditingDescription] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [deletingProjectId, setDeletingProjectId] = useState<number | null>(
        null
    );

    const fetchProjects = async () => {
        if (!parsedWorkspaceId) {
            alert("워크스페이스 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return;
        }

        try {
            setIsLoading(true);

            const response = await getProjects(parsedWorkspaceId);

            setProjects(response.data);
        } catch (error) {
            console.error("프로젝트 목록 조회 실패:", error);
            alert("프로젝트 목록 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateProject = async () => {
        if (!name.trim()) {
            alert("프로젝트 이름을 입력해주세요.");
            return;
        }

        if (!parsedWorkspaceId) {
            alert("워크스페이스 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return;
        }

        try {
            setIsCreating(true);

            await createProject(parsedWorkspaceId, {
                name,
                description,
            });

            setName("");
            setDescription("");

            await fetchProjects();
        } catch (error) {
            console.error("프로젝트 생성 실패:", error);
            alert("프로젝트 생성에 실패했습니다.");
        } finally {
            setIsCreating(false);
        }
    };

    const handleStartEdit = (project: ProjectResponse) => {
        const projectId = project.projectId ?? project.id;

        if (!projectId) {
            alert("프로젝트 ID가 올바르지 않습니다.");
            return;
        }

        setEditingProjectId(projectId);
        setEditingName(project.name);
        setEditingDescription(project.description);
    };

    const handleCancelEdit = () => {
        setEditingProjectId(null);
        setEditingName("");
        setEditingDescription("");
    };

    const handleUpdateProject = async (projectId: number) => {
        if (!parsedWorkspaceId) {
            alert("워크스페이스 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return;
        }

        if (!editingName.trim()) {
            alert("프로젝트 이름을 입력해주세요.");
            return;
        }

        try {
            setIsUpdating(true);

            await updateProject(parsedWorkspaceId, projectId, {
                name: editingName,
                description: editingDescription,
            });

            handleCancelEdit();
            await fetchProjects();
        } catch (error) {
            console.error("프로젝트 수정 실패:", error);
            alert("프로젝트 수정에 실패했습니다.");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleUpdateProjectStatus = async (
        projectId: number,
        status: ProjectStatus
    ) => {
        if (!parsedWorkspaceId) {
            alert("워크스페이스 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return;
        }

        try {
            await updateProjectStatus(parsedWorkspaceId, projectId, {
                status,
            });

            await fetchProjects();
        } catch (error) {
            console.error("프로젝트 상태 변경 실패:", error);
            alert("프로젝트 상태 변경에 실패했습니다.");
        }
    };

    const handleDeleteProject = async (projectId: number) => {
        if (!parsedWorkspaceId) {
            alert("워크스페이스 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return;
        }

        const confirmed = window.confirm(
            "프로젝트를 삭제하시겠습니까? 하위 태스크도 함께 영향을 받을 수 있습니다."
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingProjectId(projectId);

            await deleteProject(parsedWorkspaceId, projectId);

            if (editingProjectId === projectId) {
                handleCancelEdit();
            }

            await fetchProjects();
        } catch (error) {
            console.error("프로젝트 삭제 실패:", error);
            alert("프로젝트 삭제에 실패했습니다.");
        } finally {
            setDeletingProjectId(null);
        }
    };

    const getStatusClassName = (status: ProjectStatus) => {
        if (status === "ACTIVE") {
            return "bg-emerald-100 text-emerald-700";
        }

        if (status === "ARCHIVED") {
            return "bg-slate-100 text-slate-600";
        }

        return "bg-slate-100 text-slate-600";
    };

    useEffect(() => {
        void fetchProjects();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workspaceId]);

    return (
        <PageLayout
            subtitle={`Workspace #${parsedWorkspaceId} / Project`}
            actions={[
                {
                    label: "워크스페이스",
                    path: "/workspaces",
                },
                {
                    label: "대시보드",
                    path: "/dashboard",
                },
                {
                    label: "알림",
                    path: "/notifications",
                },
            ]}
        >
            <section className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 py-8 lg:grid-cols-[360px_1fr]">
                <aside className="rounded-2xl bg-white p-6 shadow">
                    <h2 className="text-lg font-bold text-slate-900">프로젝트 생성</h2>

                    <div className="mt-5 flex flex-col gap-4">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            이름
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                type="text"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="예: TaskFlow 개발"
                            />
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            설명
                            <textarea
                                className="min-h-28 resize-none rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={description}
                                onChange={(event) => setDescription(event.target.value)}
                                placeholder="프로젝트 설명을 입력하세요."
                            />
                        </label>

                        <button
                            className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                            type="button"
                            onClick={handleCreateProject}
                            disabled={isCreating}
                        >
                            {isCreating ? "생성 중..." : "프로젝트 생성"}
                        </button>
                    </div>
                </aside>

                <section className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                프로젝트 목록
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                현재 워크스페이스의 프로젝트 목록입니다.
                            </p>
                        </div>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => {
                                void fetchProjects();
                            }}
                        >
                            새로고침
                        </button>
                    </div>

                    <div className="mt-6">
                        {isLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                불러오는 중...
                            </div>
                        ) : projects.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 생성된 프로젝트가 없습니다.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {projects.map((project) => {
                                    const projectId = project.projectId ?? project.id;

                                    if (!projectId) {
                                        return null;
                                    }

                                    const isEditing = editingProjectId === projectId;

                                    return (
                                        <article
                                            key={projectId}
                                            className="rounded-xl border border-slate-200 p-5 hover:border-slate-400"
                                        >
                                            {isEditing ? (
                                                <div className="flex flex-col gap-4">
                                                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                                                        이름
                                                        <input
                                                            className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                                            type="text"
                                                            value={editingName}
                                                            onChange={(event) =>
                                                                setEditingName(event.target.value)
                                                            }
                                                        />
                                                    </label>

                                                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                                                        설명
                                                        <textarea
                                                            className="min-h-24 resize-none rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                                            value={editingDescription}
                                                            onChange={(event) =>
                                                                setEditingDescription(event.target.value)
                                                            }
                                                        />
                                                    </label>

                                                    <div className="flex gap-2">
                                                        <button
                                                            className="flex-1 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                                                            type="button"
                                                            onClick={() => {
                                                                void handleUpdateProject(projectId);
                                                            }}
                                                            disabled={isUpdating}
                                                        >
                                                            {isUpdating ? "저장 중..." : "저장"}
                                                        </button>

                                                        <button
                                                            className="flex-1 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                            type="button"
                                                            onClick={handleCancelEdit}
                                                            disabled={isUpdating}
                                                        >
                                                            취소
                                                        </button>
                                                    </div>
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="flex items-start justify-between gap-3">
                                                        <div>
                                                            <h3 className="text-base font-bold text-slate-900">
                                                                {project.name}
                                                            </h3>
                                                            <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                                {project.description || "설명이 없습니다."}
                                                            </p>
                                                        </div>

                                                        <span
                                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClassName(
                                                                project.status
                                                            )}`}
                                                        >
                              {getProjectStatusLabel(project.status)}
                            </span>
                                                    </div>

                                                    <div className="mt-5 flex flex-col gap-2">
                                                        <select
                                                            className="rounded-lg border border-slate-300 px-3 py-2 text-sm"
                                                            value={project.status}
                                                            onChange={(event) => {
                                                                void handleUpdateProjectStatus(
                                                                    projectId,
                                                                    event.target.value as ProjectStatus
                                                                );
                                                            }}
                                                        >
                                                            <option value="ACTIVE">진행 중</option>
                                                            <option value="ARCHIVED">보관됨</option>
                                                        </select>

                                                        <button
                                                            className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                            type="button"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/workspaces/${parsedWorkspaceId}/projects/${projectId}/tasks`
                                                                )
                                                            }
                                                        >
                                                            태스크 보기
                                                        </button>

                                                        <div className="grid grid-cols-2 gap-2">
                                                            <button
                                                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                                type="button"
                                                                onClick={() => handleStartEdit(project)}
                                                            >
                                                                수정
                                                            </button>

                                                            <button
                                                                className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                                type="button"
                                                                onClick={() => {
                                                                    void handleDeleteProject(projectId);
                                                                }}
                                                                disabled={deletingProjectId === projectId}
                                                            >
                                                                {deletingProjectId === projectId
                                                                    ? "삭제 중..."
                                                                    : "삭제"}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </>
                                            )}
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>
            </section>
        </PageLayout>
    );
}

export default ProjectPage;