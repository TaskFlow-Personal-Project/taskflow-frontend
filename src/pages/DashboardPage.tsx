import { useNavigate } from "react-router-dom";
import PageLayout from "../components/layout/PageLayout";

function DashboardPage() {
    const navigate = useNavigate();

    return (
        <PageLayout subtitle="Dashboard">
            <section className="mx-auto max-w-6xl px-6 py-8">
                <div className="rounded-2xl bg-white p-8 shadow">
                    <h2 className="text-2xl font-bold text-slate-900">
                        TaskFlow에 오신 것을 환영합니다.
                    </h2>

                    <p className="mt-3 text-slate-600">
                        워크스페이스를 생성하고 프로젝트와 태스크를 관리해보세요.
                    </p>

                    <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                        <button
                            className="rounded-xl border border-slate-200 bg-white p-6 text-left hover:border-slate-400 hover:shadow"
                            type="button"
                            onClick={() => navigate("/workspaces")}
                        >
                            <h3 className="text-lg font-bold text-slate-900">Workspace</h3>
                            <p className="mt-2 text-sm text-slate-500">
                                워크스페이스 목록 조회 및 생성을 진행합니다.
                            </p>
                        </button>

                        <button
                            className="rounded-xl border border-slate-200 bg-white p-6 text-left hover:border-slate-400 hover:shadow"
                            type="button"
                            onClick={() => navigate("/notifications")}
                        >
                            <h3 className="text-lg font-bold text-slate-900">
                                Notification
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                배정 및 댓글 알림을 확인합니다.
                            </p>
                        </button>

                        <button
                            className="rounded-xl border border-slate-200 bg-white p-6 text-left hover:border-slate-400 hover:shadow"
                            type="button"
                            onClick={() => navigate("/my-page")}
                        >
                            <h3 className="text-lg font-bold text-slate-900">My Page</h3>
                            <p className="mt-2 text-sm text-slate-500">
                                로그인한 사용자의 이름, 이메일, 권한을 확인합니다.
                            </p>
                        </button>
                    </div>
                </div>
            </section>
        </PageLayout>
    );
}

export default DashboardPage;