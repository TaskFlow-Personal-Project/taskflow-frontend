import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import {
    getNotifications,
    readNotification,
} from "../features/notification/notificationApi";
import type { NotificationResponse } from "../features/notification/notificationTypes";

function NotificationPage() {
    const navigate = useNavigate();

    const [notifications, setNotifications] = useState<NotificationResponse[]>(
        []
    );
    const [isLoading, setIsLoading] = useState(false);

    const fetchNotifications = async () => {
        try {
            setIsLoading(true);

            const response = await getNotifications();

            setNotifications(response.data);
        } catch (error) {
            console.error("알림 목록 조회 실패:", error);
            alert("알림 목록 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleReadNotification = async (notificationId: number) => {
        try {
            await readNotification(notificationId);

            await fetchNotifications();
        } catch (error) {
            console.error("알림 읽음 처리 실패:", error);
            alert("알림 읽음 처리에 실패했습니다.");
        }
    };

    const handleMoveToTaskDetail = (notification: NotificationResponse) => {
        if (
            notification.workspaceId === null ||
            notification.projectId === null ||
            notification.taskId === null
        ) {
            alert("Task 상세 화면으로 이동하는 데 필요한 정보가 없습니다.");
            return;
        }

        navigate(
            `/workspaces/${notification.workspaceId}/projects/${notification.projectId}/tasks/${notification.taskId}/detail`
        );
    };

    const getNotificationTypeLabel = (type: NotificationResponse["type"]) => {
        if (type === "TASK_ASSIGNED") {
            return "태스크 배정";
        }

        if (type === "TASK_COMMENTED") {
            return "댓글 알림";
        }

        return type;
    };

    const getNotificationTypeClassName = (
        type: NotificationResponse["type"]
    ) => {
        if (type === "TASK_ASSIGNED") {
            return "bg-blue-100 text-blue-700";
        }

        if (type === "TASK_COMMENTED") {
            return "bg-emerald-100 text-emerald-700";
        }

        return "bg-slate-100 text-slate-700";
    };

    const unreadCount = notifications.filter(
        (notification) => !notification.readStatus
    ).length;

    useEffect(() => {
        void fetchNotifications();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <PageLayout
            subtitle="Notification"
            actions={[
                {
                    label: "대시보드",
                    path: "/dashboard",
                },
                {
                    label: "워크스페이스",
                    path: "/workspaces",
                },
            ]}
        >
            <section className="mx-auto max-w-6xl px-6 py-8">
                <article className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">알림 목록</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                전체 {notifications.length}개 / 읽지 않은 알림 {unreadCount}개
                            </p>
                        </div>

                        <button
                            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                            type="button"
                            onClick={() => {
                                void fetchNotifications();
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
                        ) : notifications.length === 0 ? (
                            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                아직 알림이 없습니다.
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {notifications.map((notification) => (
                                    <article
                                        key={notification.notificationId}
                                        className={`rounded-xl border p-5 ${
                                            notification.readStatus
                                                ? "border-slate-200 bg-white"
                                                : "border-slate-300 bg-slate-50"
                                        }`}
                                    >
                                        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                          <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${getNotificationTypeClassName(
                                  notification.type
                              )}`}
                          >
                            {getNotificationTypeLabel(notification.type)}
                          </span>

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                                            notification.readStatus
                                                                ? "bg-slate-100 text-slate-500"
                                                                : "bg-red-100 text-red-600"
                                                        }`}
                                                    >
                            {notification.readStatus ? "읽음" : "읽지 않음"}
                          </span>
                                                </div>

                                                <p className="mt-3 text-base font-semibold text-slate-900">
                                                    {notification.message}
                                                </p>

                                                <div className="mt-3 flex flex-wrap gap-3 text-xs text-slate-500">
                          <span>
                            Notification #{notification.notificationId}
                          </span>
                                                    <span>Receiver #{notification.receiverId}</span>
                                                    <span>
                            Workspace{" "}
                                                        {notification.workspaceId === null
                                                            ? "없음"
                                                            : `#${notification.workspaceId}`}
                          </span>
                                                    <span>
                            Project{" "}
                                                        {notification.projectId === null
                                                            ? "없음"
                                                            : `#${notification.projectId}`}
                          </span>
                                                    <span>
                            Task{" "}
                                                        {notification.taskId === null
                                                            ? "없음"
                                                            : `#${notification.taskId}`}
                          </span>
                                                    <span>{notification.createdAt}</span>
                                                </div>
                                            </div>

                                            <div className="flex min-w-36 flex-col gap-2">
                                                {!notification.readStatus && (
                                                    <button
                                                        className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                                        type="button"
                                                        onClick={() => {
                                                            void handleReadNotification(
                                                                notification.notificationId
                                                            );
                                                        }}
                                                    >
                                                        읽음 처리
                                                    </button>
                                                )}

                                                <button
                                                    className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                                    type="button"
                                                    onClick={() => handleMoveToTaskDetail(notification)}
                                                >
                                                    태스크 확인
                                                </button>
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

export default NotificationPage;