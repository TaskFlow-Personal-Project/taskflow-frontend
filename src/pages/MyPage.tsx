import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";
import {
    getMyInfo,
    updateMyInfo,
    updateMyPassword,
} from "../features/user/userApi";
import type { UserMeResponse } from "../features/user/userTypes";
import { useAuthStore } from "../stores/authStore";

function MyPage() {
    const navigate = useNavigate();
    const clearTokens = useAuthStore((state) => state.clearTokens);

    const [user, setUser] = useState<UserMeResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const [isEditMode, setIsEditMode] = useState(false);
    const [editName, setEditName] = useState("");
    const [editEmail, setEditEmail] = useState("");
    const [editCurrentPassword, setEditCurrentPassword] = useState("");

    const [passwordCurrentPassword, setPasswordCurrentPassword] = useState("");
    const [passwordNewPassword, setPasswordNewPassword] = useState("");
    const [passwordNewPasswordConfirm, setPasswordNewPasswordConfirm] =
        useState("");

    const fetchMyInfo = async () => {
        try {
            setIsLoading(true);

            const response = await getMyInfo();

            setUser(response.data);
            setEditName(response.data.name);
            setEditEmail(response.data.email);
        } catch (error) {
            console.error("내 정보 조회 실패:", error);
            alert("내 정보 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleStartEdit = () => {
        if (!user) {
            return;
        }

        setEditName(user.name);
        setEditEmail(user.email);
        setEditCurrentPassword("");
        setIsEditMode(true);
    };

    const handleCancelEdit = () => {
        if (!user) {
            return;
        }

        setEditName(user.name);
        setEditEmail(user.email);
        setEditCurrentPassword("");
        setIsEditMode(false);
    };

    const handleUpdateProfile = async () => {
        if (!editName.trim()) {
            alert("이름을 입력해주세요.");
            return;
        }

        if (!editEmail.trim()) {
            alert("이메일을 입력해주세요.");
            return;
        }

        if (!editCurrentPassword.trim()) {
            alert("현재 비밀번호를 입력해주세요.");
            return;
        }

        try {
            const response = await updateMyInfo({
                name: editName,
                email: editEmail,
                currentPassword: editCurrentPassword,
            });

            const isEmailChanged = user?.email !== response.data.email;

            setUser(response.data);
            setIsEditMode(false);
            setEditCurrentPassword("");

            if (isEmailChanged) {
                alert("이메일이 변경되었습니다. 다시 로그인해주세요.");
                clearTokens();
                navigate("/login");
                return;
            }

            alert("내 정보가 수정되었습니다.");
        } catch (error) {
            console.error("내 정보 수정 실패:", error);
            alert("내 정보 수정에 실패했습니다. 현재 비밀번호 또는 이메일을 확인해주세요.");
        }
    };

    const handleUpdatePassword = async () => {
        if (!passwordCurrentPassword.trim()) {
            alert("현재 비밀번호를 입력해주세요.");
            return;
        }

        if (!passwordNewPassword.trim()) {
            alert("새 비밀번호를 입력해주세요.");
            return;
        }

        if (passwordNewPassword.length < 8) {
            alert("새 비밀번호는 8자 이상이어야 합니다.");
            return;
        }

        if (passwordNewPassword !== passwordNewPasswordConfirm) {
            alert("새 비밀번호 확인이 일치하지 않습니다.");
            return;
        }

        try {
            await updateMyPassword({
                currentPassword: passwordCurrentPassword,
                newPassword: passwordNewPassword,
            });

            alert("비밀번호가 변경되었습니다. 다시 로그인해주세요.");

            clearTokens();
            navigate("/login");
        } catch (error) {
            console.error("비밀번호 변경 실패:", error);
            alert("비밀번호 변경에 실패했습니다. 현재 비밀번호를 확인해주세요.");
        }
    };

    const getRoleLabel = (role: UserMeResponse["role"]) => {
        if (role === "ADMIN") {
            return "관리자";
        }

        if (role === "USER") {
            return "일반 사용자";
        }

        return role;
    };

    const getRoleClassName = (role: UserMeResponse["role"]) => {
        if (role === "ADMIN") {
            return "bg-purple-100 text-purple-700";
        }

        if (role === "USER") {
            return "bg-blue-100 text-blue-700";
        }

        return "bg-slate-100 text-slate-700";
    };

    useEffect(() => {
        void fetchMyInfo();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <PageLayout
            subtitle="My Page"
            actions={[
                {
                    label: "대시보드",
                    path: "/dashboard",
                },
                {
                    label: "워크스페이스",
                    path: "/workspaces",
                },
                {
                    label: "알림",
                    path: "/notifications",
                },
            ]}
        >
            <section className="mx-auto max-w-6xl px-6 py-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <article className="rounded-2xl bg-white p-6 shadow lg:col-span-2">
                        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">내 정보</h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    로그인한 사용자의 기본 정보를 확인하고 수정합니다.
                                </p>
                            </div>

                            <button
                                className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                type="button"
                                onClick={() => {
                                    void fetchMyInfo();
                                }}
                            >
                                새로고침
                            </button>
                        </div>

                        {isLoading ? (
                            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                내 정보를 불러오는 중...
                            </div>
                        ) : !user ? (
                            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                사용자 정보가 없습니다.
                            </div>
                        ) : (
                            <div className="mt-8">
                                <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:flex-row md:items-center md:justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-500">
                                            로그인 사용자
                                        </p>
                                        <h3 className="mt-2 text-3xl font-bold text-slate-900">
                                            {user.name}
                                        </h3>
                                        <p className="mt-2 text-sm text-slate-500">{user.email}</p>
                                    </div>

                                    <span
                                        className={`w-fit rounded-full px-4 py-2 text-sm font-bold ${getRoleClassName(
                                            user.role
                                        )}`}
                                    >
                    {getRoleLabel(user.role)}
                  </span>
                                </div>

                                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                                    <div className="rounded-xl bg-slate-50 p-5">
                                        <p className="text-sm font-semibold text-slate-500">
                                            사용자 번호
                                        </p>
                                        <p className="mt-3 text-xl font-bold text-slate-900">
                                            User #{user.userId}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-slate-50 p-5">
                                        <p className="text-sm font-semibold text-slate-500">이름</p>
                                        <p className="mt-3 text-xl font-bold text-slate-900">
                                            {user.name}
                                        </p>
                                    </div>

                                    <div className="rounded-xl bg-slate-50 p-5">
                                        <p className="text-sm font-semibold text-slate-500">권한</p>
                                        <p className="mt-3 text-xl font-bold text-slate-900">
                                            {getRoleLabel(user.role)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        )}
                    </article>

                    <article className="rounded-2xl bg-white p-6 shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-lg font-bold text-slate-900">
                                    개인정보 수정
                                </h2>
                                <p className="mt-1 text-sm text-slate-500">
                                    이름과 이메일을 수정합니다.
                                </p>
                            </div>

                            {!isEditMode && (
                                <button
                                    className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                                    type="button"
                                    onClick={handleStartEdit}
                                    disabled={!user}
                                >
                                    수정
                                </button>
                            )}
                        </div>

                        {!user ? (
                            <div className="mt-6 rounded-xl border border-dashed border-slate-300 p-8 text-center text-slate-500">
                                사용자 정보를 먼저 불러와야 합니다.
                            </div>
                        ) : !isEditMode ? (
                            <div className="mt-6 space-y-4">
                                <div>
                                    <p className="text-sm font-semibold text-slate-500">이름</p>
                                    <p className="mt-2 rounded-lg bg-slate-50 px-4 py-3 text-slate-900">
                                        {user.name}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-slate-500">이메일</p>
                                    <p className="mt-2 rounded-lg bg-slate-50 px-4 py-3 text-slate-900">
                                        {user.email}
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="mt-6 space-y-4">
                                <div>
                                    <label className="text-sm font-semibold text-slate-700">
                                        이름
                                    </label>
                                    <input
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                                        value={editName}
                                        onChange={(event) => setEditName(event.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-slate-700">
                                        이메일
                                    </label>
                                    <input
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                                        type="email"
                                        value={editEmail}
                                        onChange={(event) => setEditEmail(event.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="text-sm font-semibold text-slate-700">
                                        현재 비밀번호
                                    </label>
                                    <input
                                        className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                                        type="password"
                                        value={editCurrentPassword}
                                        onChange={(event) =>
                                            setEditCurrentPassword(event.target.value)
                                        }
                                        placeholder="이메일 변경 및 본인 확인을 위해 입력"
                                    />
                                </div>

                                <div className="flex gap-3">
                                    <button
                                        className="flex-1 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700"
                                        type="button"
                                        onClick={() => {
                                            void handleUpdateProfile();
                                        }}
                                    >
                                        저장
                                    </button>

                                    <button
                                        className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                                        type="button"
                                        onClick={handleCancelEdit}
                                    >
                                        취소
                                    </button>
                                </div>
                            </div>
                        )}
                    </article>

                    <article className="rounded-2xl bg-white p-6 shadow">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">
                                비밀번호 변경
                            </h2>
                            <p className="mt-1 text-sm text-slate-500">
                                현재 비밀번호 확인 후 새 비밀번호로 변경합니다.
                            </p>
                        </div>

                        <div className="mt-6 space-y-4">
                            <div>
                                <label className="text-sm font-semibold text-slate-700">
                                    현재 비밀번호
                                </label>
                                <input
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                                    type="password"
                                    value={passwordCurrentPassword}
                                    onChange={(event) =>
                                        setPasswordCurrentPassword(event.target.value)
                                    }
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-slate-700">
                                    새 비밀번호
                                </label>
                                <input
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                                    type="password"
                                    value={passwordNewPassword}
                                    onChange={(event) =>
                                        setPasswordNewPassword(event.target.value)
                                    }
                                    placeholder="8자 이상"
                                />
                            </div>

                            <div>
                                <label className="text-sm font-semibold text-slate-700">
                                    새 비밀번호 확인
                                </label>
                                <input
                                    className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3"
                                    type="password"
                                    value={passwordNewPasswordConfirm}
                                    onChange={(event) =>
                                        setPasswordNewPasswordConfirm(event.target.value)
                                    }
                                />
                            </div>

                            <button
                                className="w-full rounded-lg bg-red-500 px-4 py-3 text-sm font-semibold text-white hover:bg-red-600"
                                type="button"
                                onClick={() => {
                                    void handleUpdatePassword();
                                }}
                            >
                                비밀번호 변경
                            </button>
                        </div>
                    </article>
                </div>
            </section>
        </PageLayout>
    );
}

export default MyPage;