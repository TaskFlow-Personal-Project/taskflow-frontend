import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    createWorkspace,
    getWorkspaces,
} from "../features/workspace/workspaceApi";
import type { WorkspaceResponse } from "../features/workspace/workspaceTypes";
import { useAuthStore } from "../stores/authStore";

function WorkspacePage() {
    const navigate = useNavigate();
    const clearTokens = useAuthStore((state) => state.clearTokens);

    const [workspaces, setWorkspaces] = useState<WorkspaceResponse[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const fetchWorkspaces = async () => {
        try {
            setIsLoading(true);

            const response = await getWorkspaces();

            setWorkspaces(response.data);
        } catch (error) {
            console.error("워크스페이스 목록 조회 실패:", error);
            alert("워크스페이스 목록 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateWorkspace = async () => {
        if (!name.trim()) {
            alert("워크스페이스 이름을 입력해주세요.");
            return;
        }

        try {
            setIsCreating(true);

            await createWorkspace({
                name,
                description,
            });

            setName("");
            setDescription("");

            await fetchWorkspaces();
        } catch (error) {
            console.error("워크스페이스 생성 실패:", error);
            alert("워크스페이스 생성에 실패했습니다.");
        } finally {
            setIsCreating(false);
        }
    };

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    useEffect(() => {
        fetchWorkspaces();
    }, []);

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">TaskFlow</h1>
                        <p className="text-sm text-slate-500">Workspace</p>
                    </div>

                    <div className="flex items-center gap-3">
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
                        워크스페이스 생성
                    </h2>

                    <div className="mt-5 flex flex-col gap-4">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            이름
                            <input
                                className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                type="text"
                                value={name}
                                onChange={(event) => setName(event.target.value)}
                                placeholder="예: 개발팀 워크스페이스"
                            />
                        </label>

                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            설명
                            <textarea
                                className="min-h-28 resize-none rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={description}
                                onChange={(event) => setDescription(event.target.value)}
                                placeholder="워크스페이스 설명을 입력하세요."
                            />
                        </label>

                        <button
                            className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                            type="button"
                            onClick={handleCreateWorkspace}
                            disabled={isCreating}
                        >
                            {isCreating ? "생성 중..." : "워크스페이스 생성"}
                        </button>
                    </div>
                </aside>

                <section className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                내 워크스페이스
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                참여 중인 워크스페이스 목록입니다.
                            </p>
                        </div>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={fetchWorkspaces}
                        >
                            새로고침
                        </button>
                    </div>

                    <div className="mt-6">
                        {isLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                불러오는 중...
                            </div>
                        ) : workspaces.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 생성된 워크스페이스가 없습니다.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {workspaces.map((workspace) => {
                                    const workspaceId = workspace.workspaceId ?? workspace.id;

                                    return (
                                        <article
                                            key={workspaceId}
                                            className="rounded-xl border border-slate-200 p-5 hover:border-slate-400"
                                        >
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <h3 className="text-base font-bold text-slate-900">
                                                        {workspace.name}
                                                    </h3>
                                                    <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                        {workspace.description || "설명이 없습니다."}
                                                    </p>
                                                </div>

                                                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                          #{workspaceId}
                        </span>
                                            </div>

                                            <button
                                                className="mt-5 w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                type="button"
                                                onClick={() => navigate(`/workspaces/${workspaceId}/projects`)}
                                            >
                                                프로젝트 보기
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

export default WorkspacePage;