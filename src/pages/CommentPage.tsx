import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import {
    createComment,
    deleteComment,
    getComments,
    updateComment,
} from "../features/comment/commentApi";
import type { CommentResponse } from "../features/comment/commentTypes";

function CommentPage() {
    const navigate = useNavigate();
    const { workspaceId, projectId, taskId } = useParams();

    const parsedWorkspaceId = Number(workspaceId);
    const parsedProjectId = Number(projectId);
    const parsedTaskId = Number(taskId);

    const [comments, setComments] = useState<CommentResponse[]>([]);
    const [content, setContent] = useState("");

    const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
    const [editingContent, setEditingContent] = useState("");

    const [isLoading, setIsLoading] = useState(false);
    const [isCreating, setIsCreating] = useState(false);

    const validateParams = () => {
        if (!parsedWorkspaceId || !parsedProjectId || !parsedTaskId) {
            alert("요청 경로가 올바르지 않습니다.");
            navigate("/workspaces");
            return false;
        }

        return true;
    };

    const fetchComments = async () => {
        if (!validateParams()) {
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
        if (!validateParams()) {
            return;
        }

        if (!content.trim()) {
            alert("댓글 내용을 입력해주세요.");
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
            console.error("댓글 작성 실패:", error);
            alert("댓글 작성에 실패했습니다.");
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
        if (!validateParams()) {
            return;
        }

        if (!editingContent.trim()) {
            alert("수정할 댓글 내용을 입력해주세요.");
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
            alert("댓글 수정에 실패했습니다.");
        }
    };

    const handleDeleteComment = async (commentId: number) => {
        if (!validateParams()) {
            return;
        }

        const confirmed = window.confirm("댓글을 삭제하시겠습니까?");

        if (!confirmed) {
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
            alert("댓글 삭제에 실패했습니다.");
        }
    };

    useEffect(() => {
        void fetchComments();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [workspaceId, projectId, taskId]);

    return (
        <PageLayout
            subtitle={`Workspace #${parsedWorkspaceId} / Project #${parsedProjectId} / Task #${parsedTaskId} / Comment`}
            actions={[
                {
                    label: "태스크 상세",
                    path: `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks/${parsedTaskId}/detail`,
                },
                {
                    label: "태스크 목록",
                    path: `/workspaces/${parsedWorkspaceId}/projects/${parsedProjectId}/tasks`,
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
                            <h2 className="text-lg font-bold text-slate-900">댓글</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                태스크에 대한 의견을 작성하고 관리합니다.
                            </p>
                        </div>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => {
                                void fetchComments();
                            }}
                        >
                            새로고침
                        </button>
                    </div>

                    <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
                        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                            댓글 작성
                            <textarea
                                className="min-h-28 resize-none rounded-lg border border-slate-300 bg-white px-3 py-2 focus:border-slate-900"
                                value={content}
                                onChange={(event) => setContent(event.target.value)}
                                placeholder="댓글 내용을 입력하세요."
                            />
                        </label>

                        <div className="mt-4 flex justify-end">
                            <button
                                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:bg-slate-400"
                                type="button"
                                onClick={handleCreateComment}
                                disabled={isCreating}
                            >
                                {isCreating ? "작성 중..." : "댓글 작성"}
                            </button>
                        </div>
                    </div>

                    <div className="mt-6">
                        {isLoading ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                댓글을 불러오는 중...
                            </div>
                        ) : comments.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 작성된 댓글이 없습니다.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {comments.map((comment) => (
                                    <article
                                        key={comment.commentId}
                                        className="rounded-xl border border-slate-200 p-5"
                                    >
                                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                            <div className="flex-1">
                                                <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                            Comment #{comment.commentId}
                          </span>

                                                    <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                            {comment.writerName}
                          </span>
                                                </div>

                                                {editingCommentId === comment.commentId ? (
                                                    <textarea
                                                        className="mt-4 min-h-24 w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-slate-900"
                                                        value={editingContent}
                                                        onChange={(event) =>
                                                            setEditingContent(event.target.value)
                                                        }
                                                    />
                                                ) : (
                                                    <p className="mt-4 whitespace-pre-wrap text-sm text-slate-700">
                                                        {comment.content}
                                                    </p>
                                                )}

                                                <div className="mt-4 flex flex-wrap gap-3 text-xs text-slate-500">
                                                    <span>작성자 #{comment.writerId}</span>
                                                    <span>생성일 {comment.createdAt}</span>
                                                    <span>수정일 {comment.updatedAt}</span>
                                                </div>
                                            </div>

                                            <div className="flex min-w-32 flex-col gap-2">
                                                {editingCommentId === comment.commentId ? (
                                                    <>
                                                        <button
                                                            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                            type="button"
                                                            onClick={() => {
                                                                void handleUpdateComment(comment.commentId);
                                                            }}
                                                        >
                                                            저장
                                                        </button>

                                                        <button
                                                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                            type="button"
                                                            onClick={handleCancelEdit}
                                                        >
                                                            취소
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <button
                                                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                            type="button"
                                                            onClick={() => handleStartEdit(comment)}
                                                        >
                                                            수정
                                                        </button>

                                                        <button
                                                            className="rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50"
                                                            type="button"
                                                            onClick={() => {
                                                                void handleDeleteComment(comment.commentId);
                                                            }}
                                                        >
                                                            삭제
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        )}
                    </div>
                </article>
            </section>
        </PageLayout>
    );
}

export default CommentPage;