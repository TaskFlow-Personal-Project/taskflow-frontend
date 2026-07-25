import { useEffect, useState } from "react";
import PageLayout from "../components/layout/PageLayout";
import { getMyInfo } from "../features/user/userApi";
import type { UserMeResponse } from "../features/user/userTypes";

function MyPage() {
    const [user, setUser] = useState<UserMeResponse | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const fetchMyInfo = async () => {
        try {
            setIsLoading(true);

            const response = await getMyInfo();

            setUser(response.data);
        } catch (error) {
            console.error("내 정보 조회 실패:", error);
            alert("내 정보 조회에 실패했습니다.");
        } finally {
            setIsLoading(false);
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
                <article className="rounded-2xl bg-white p-6 shadow">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div>
                            <h2 className="text-lg font-bold text-slate-900">내 정보</h2>
                            <p className="mt-1 text-sm text-slate-500">
                                로그인한 사용자의 기본 정보를 확인합니다.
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
            </section>
        </PageLayout>
    );
}

export default MyPage;