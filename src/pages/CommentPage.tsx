import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    createComment,
    deleteComment,
    getComments,
    updateComment,
} from "../features/comment/commentApi";
import type { CommentResponse } from "../features/comment/commentTypes";
import { useAuthStore } from "../stores/authStore";

function CommentPage() {
    const navigate = useNavigate();
    const { workspaceId, projectId, taskId } = useParams();

    const clearTokens = useAuthStore((state) => state.clearTokens);

    const parsedWorkspaceId = Number(workspaceId);
    const parsedProjectId = Number(projectId);
    const parsedTaskId = Number(taskId);

    const [comments, setComments] = useState<CommentResponse[]>([]);
    const [content, setContent] = useState("");

    const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
    const [editingContent, setEditingContent] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const validateRouteParams = () => {
        if (!parsedWorkspaceId || !parsedProjectId || !parsedTaskId) {
            alert("워크스페이스, 프로젝트 또는 태스크 ID가 올바르지 않습니다.");
            navigate("/workspaces");
            return false;
        }

        return true;
    };

    const fetchComments = async () => {
        if (!validateRouteParams()) {
            return;
        }

        try {
            setIsLoading(true);

            const response = await getComments(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId
            );

            setComments(response.data);
        } catch (error) {
            console.error("댓글 목록 조회 실패:", error);
            alert("댓글 목록 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateComment = async () => {
        if (!content.trim()) {
            alert("댓글 내용을 입력해주세요.");
            return;
        }

        if (!validateRouteParams()) {
            return;
        }

        try {
            setIsCreating(true);

            await createComment(parsedWorkspaceId, parsedProjectId, parsedTaskId, {
                content,
            });

            setContent("");

            await fetchComments();
        } catch (error) {
            console.error("댓글 생성 실패:", error);
            alert("댓글 생성에 실패했습니다.");
        } finally {
            setIsCreating(false);
        }
    };

    const handleStartEdit = (comment: CommentResponse) => {
        setEditingCommentId(comment.commentId);
        setEditingContent(comment.content);
    };

    const handleCancelEdit = () => {
        setEditingCommentId(null);
        setEditingContent("");
    };

    const handleUpdateComment = async (commentId: number) => {
        if (!editingContent.trim()) {
            alert("수정할 댓글 내용을 입력해주세요.");
            return;
        }

        if (!validateRouteParams()) {
            return;
        }

        try {
            await updateComment(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId,
                commentId,
                {
                    content: editingContent,
                }
            );

            setEditingCommentId(null);
            setEditingContent("");

            await fetchComments();
        } catch (error) {
            console.error("댓글 수정 실패:", error);
            alert("댓글 수정에 실패했습니다. 작성자만 수정할 수 있습니다.");
        }
    };

    const handleDeleteComment = async (commentId: number) => {
        if (!confirm("댓글을 삭제하시겠습니까?")) {
            return;
        }

        if (!validateRouteParams()) {
            return;
        }

        try {
            await deleteComment(
                parsedWorkspaceId,
                parsedProjectId,
                parsedTaskId,
                commentId
            );

            await fetchComments();
        } catch (error) {
            console.error("댓글 삭제 실패:", error);
            alert("댓글 삭제에 실패했습니다. 작성자만 삭제할 수 있습니다.");
        }
    };

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    useEffect(() => {
        fetchComments();
    }, [workspaceId, projectId, taskId]);

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">TaskFlow</h1>
                        <p className="text-sm text-slate-500">
                            Workspace #{parsedWorkspaceId} / Project #{parsedProjectId} / Task #
                            {parsedTaskId} / Comment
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
                                navigate(`/workspaces/${parsedWorkspaceId}/projects`)
                            }
                        >
                            프로젝트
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
                    <h2 className="text-lg font-bold text-slate-900">댓글 작성</h2>

                    <div className="mt-5 flex flex-col gap-4">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            내용
                            <textarea
                                className="min-h-40 resize-none rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                                value={content}
                                onChange={(event) => setContent(event.target.value)}
                                placeholder="댓글 내용을 입력하세요."
                            />
                        </label>

                        <button
                            className="rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                            type="button"
                            onClick={handleCreateComment}
                            disabled={isCreating}
                        >
                            {isCreating ? "작성 중..." : "댓글 작성"}
                        </button>
                    </div>
                </aside>

                <section className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">댓글 목록</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                총 {comments.length}개의 댓글이 있습니다.
                            </p>
                        </div>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={fetchComments}
                        >
                            새로고침
                        </button>
                    </div>

                    <div className="mt-6">
                        {isLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                불러오는 중...
                            </div>
                        ) : comments.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 작성된 댓글이 없습니다.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {comments.map((comment) => {
                                    const isEditing = editingCommentId === comment.commentId;

                                    return (
                                        <article
                                            key={comment.commentId}
                                            className="rounded-xl border border-slate-200 p-5"
                                        >
                                            <div className="flex flex-col gap-4">
                                                <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                                                    <div>
                                                        <h3 className="font-bold text-slate-900">
                                                            {comment.writerName}
                                                        </h3>

                                                        <div className="mt-1 flex flex-wrap gap-3 text-xs text-slate-500">
                                                            <span>Comment #{comment.commentId}</span>
                                                            <span>Writer #{comment.writerId}</span>
                                                            <span>Created {comment.createdAt}</span>
                                                            <span>Updated {comment.updatedAt}</span>
                                                        </div>
                                                    </div>

                                                    <div className="flex gap-2">
                                                        {!isEditing && (
                                                            <button
                                                                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                                type="button"
                                                                onClick={() => handleStartEdit(comment)}
                                                            >
                                                                수정
                                                            </button>
                                                        )}

                                                        <button
                                                            className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50"
                                                            type="button"
                                                            onClick={() =>
                                                                handleDeleteComment(comment.commentId)
                                                            }
                                                        >
                                                            삭제
                                                        </button>
                                                    </div>
                                                </div>

                                                {isEditing ? (
                                                    <div className="flex flex-col gap-3">
                            <textarea
                                className="min-h-28 resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900"
                                value={editingContent}
                                onChange={(event) =>
                                    setEditingContent(event.target.value)
                                }
                            />

                                                        <div className="flex justify-end gap-2">
                                                            <button
                                                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                                type="button"
                                                                onClick={handleCancelEdit}
                                                            >
                                                                취소
                                                            </button>

                                                            <button
                                                                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                                type="button"
                                                                onClick={() =>
                                                                    handleUpdateComment(comment.commentId)
                                                                }
                                                            >
                                                                저장
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <p className="whitespace-pre-wrap text-sm leading-6 text-slate-700">
                                                        {comment.content}
                                                    </p>
                                                )}
                                            </div>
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

export default CommentPage;