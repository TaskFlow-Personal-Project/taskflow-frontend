import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import {
    createWorkspace,
    deleteWorkspace,
    getWorkspaces,
    updateWorkspace,
} from "../features/workspace/workspaceApi";
import type { WorkspaceResponse } from "../features/workspace/workspaceTypes";

function WorkspacePage() {
    const navigate = useNavigate();

    const [workspaces, setWorkspaces] = useState<WorkspaceResponse[]>([]);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    const [editingWorkspaceId, setEditingWorkspaceId] = useState<number | null>(
        null
    );
    const [editingName, setEditingName] = useState("");
    const [editingDescription, setEditingDescription] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);
    const [isUpdating, setIsUpdating] = useState(false);
    const [deletingWorkspaceId, setDeletingWorkspaceId] = useState<number | null>(
        null
    );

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

    const handleStartEdit = (workspace: WorkspaceResponse) => {
        const workspaceId = workspace.workspaceId ?? workspace.id;

        if (!workspaceId) {
            alert("워크스페이스 ID가 올바르지 않습니다.");
            return;
        }

        setEditingWorkspaceId(workspaceId);
        setEditingName(workspace.name);
        setEditingDescription(workspace.description);
    };

    const handleCancelEdit = () => {
        setEditingWorkspaceId(null);
        setEditingName("");
        setEditingDescription("");
    };

    const handleUpdateWorkspace = async (workspaceId: number) => {
        if (!editingName.trim()) {
            alert("워크스페이스 이름을 입력해주세요.");
            return;
        }

        try {
            setIsUpdating(true);

            await updateWorkspace(workspaceId, {
                name: editingName,
                description: editingDescription,
            });

            handleCancelEdit();
            await fetchWorkspaces();
        } catch (error) {
            console.error("워크스페이스 수정 실패:", error);
            alert("워크스페이스 수정에 실패했습니다.");
        } finally {
            setIsUpdating(false);
        }
    };

    const handleDeleteWorkspace = async (workspaceId: number) => {
        const confirmed = window.confirm(
            "워크스페이스를 삭제하시겠습니까? 하위 프로젝트와 태스크도 함께 영향을 받을 수 있습니다."
        );

        if (!confirmed) {
            return;
        }

        try {
            setDeletingWorkspaceId(workspaceId);

            await deleteWorkspace(workspaceId);

            if (editingWorkspaceId === workspaceId) {
                handleCancelEdit();
            }

            await fetchWorkspaces();
        } catch (error) {
            console.error("워크스페이스 삭제 실패:", error);
            alert("워크스페이스 삭제에 실패했습니다.");
        } finally {
            setDeletingWorkspaceId(null);
        }
    };

    useEffect(() => {
        void fetchWorkspaces();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <PageLayout
            subtitle="Workspace"
            actions={[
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
                            onClick={() => {
                                void fetchWorkspaces();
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
                        ) : workspaces.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 생성된 워크스페이스가 없습니다.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                {workspaces.map((workspace) => {
                                    const workspaceId = workspace.workspaceId ?? workspace.id;

                                    if (!workspaceId) {
                                        return null;
                                    }

                                    const isEditing = editingWorkspaceId === workspaceId;

                                    return (
                                        <article
                                            key={workspaceId}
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
                                                                void handleUpdateWorkspace(workspaceId);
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
                                                                {workspace.name}
                                                            </h3>
                                                            <p className="mt-2 line-clamp-2 text-sm text-slate-500">
                                                                {workspace.description || "설명이 없습니다."}
                                                            </p>
                                                        </div>

                                                        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                              Workspace #{workspaceId}
                            </span>
                                                    </div>

                                                    <div className="mt-5 grid grid-cols-1 gap-2">
                                                        <button
                                                            className="w-full rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                            type="button"
                                                            onClick={() =>
                                                                navigate(`/workspaces/${workspaceId}/projects`)
                                                            }
                                                        >
                                                            프로젝트 보기
                                                        </button>

                                                        <div className="grid grid-cols-2 gap-2">
                                                            <button
                                                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                                type="button"
                                                                onClick={() => handleStartEdit(workspace)}
                                                            >
                                                                수정
                                                            </button>

                                                            <button
                                                                className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                                type="button"
                                                                onClick={() => {
                                                                    void handleDeleteWorkspace(workspaceId);
                                                                }}
                                                                disabled={deletingWorkspaceId === workspaceId}
                                                            >
                                                                {deletingWorkspaceId === workspaceId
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

export default WorkspacePage;