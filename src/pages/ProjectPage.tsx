import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    createProject,
    getProjects,
} from "../features/project/projectApi";
import type { ProjectResponse } from "../features/project/projectTypes";
import { useAuthStore } from "../stores/authStore";

function ProjectPage() {
    const navigate = useNavigate();
    const { workspaceId } = useParams();

    const clearTokens = useAuthStore((state) => state.clearTokens);

    const parsedWorkspaceId = Number(workspaceId);

    const [projects, setProjects] = useState<ProjectResponse[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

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

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    useEffect(() => {
        fetchProjects();
    }, [workspaceId]);

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">TaskFlow</h1>
                        <p className="text-sm text-slate-500">
                            Workspace #{parsedWorkspaceId} / Project
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => navigate("/workspaces")}
                        >
                            워크스페이스
                        </button>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => navigate("/dashboard")}
                        >
                            대시보드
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
                        프로젝트 생성
                    </h2>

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
                            onClick={fetchProjects}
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

                                    return (
                                        <article
                                            key={projectId}
                                            className="rounded-xl border border-slate-200 p-5 hover:border-slate-400"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="text-base font-bold text-slate-900">
                                                        {project.name}
                                                    </h3>
                                                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                        {project.description || "설명이 없습니다."}
                                                    </p>
                                                </div>

                                                <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {project.status}
                        </span>
                                            </div>

                                            <button
                                                className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                type="button"
                                                onClick={() =>
                                                    navigate(
                                                        `/workspaces/${parsedWorkspaceId}/projects/${projectId}/tasks`
                                                    )
                                                }
                                            >
                                                태스크 보기
                                            </button>
                                        </article>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </section>
            </section>
        </main>
    );
}

export default ProjectPage;