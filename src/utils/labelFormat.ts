export const getProjectStatusLabel = (status: string) => {
    if (status === "ACTIVE") {
        return "진행 중";
    }

    if (status === "ARCHIVED") {
        return "보관됨";
    }

    return status;
};

export const getTaskStatusLabel = (status: string) => {
    if (status === "TODO") {
        return "할 일";
    }

    if (status === "IN_PROGRESS") {
        return "진행 중";
    }

    if (status === "DONE") {
        return "완료";
    }

    return status;
};

export const getNotificationTypeLabel = (type: string) => {
    if (type === "TASK_ASSIGNED") {
        return "태스크 배정";
    }

    if (type === "TASK_COMMENTED") {
        return "댓글 알림";
    }

    return type;
};

export const getUserRoleLabel = (role: string) => {
    if (role === "ADMIN") {
        return "관리자";
    }

    if (role === "USER") {
        return "일반 사용자";
    }

    return role;
};