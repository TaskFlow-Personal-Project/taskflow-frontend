import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../stores/authStore";

function DashboardPage() {
    const navigate = useNavigate();
    const clearTokens = useAuthStore((state) => state.clearTokens);

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    return (
        <main className="min-h-screen bg-slate-100">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">TaskFlow</h1>
                        <p className="text-sm text-slate-500">Dashboard</p>
                    </div>

                    <button
                        className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600"
                        type="button"
                        onClick={handleLogout}
                    >
                        로그아웃
                    </button>
                </div>
            </header>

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
                            <h3 className="text-lg font-bold text-slate-900">
                                Workspace
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                워크스페이스 목록 조회 및 생성을 진행합니다.
                            </p>
                        </button>

                        <button
                            className="rounded-xl border border-slate-200 bg-white p-6 text-left opacity-60"
                            type="button"
                            disabled
                        >
                            <h3 className="text-lg font-bold text-slate-900">
                                Project
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                다음 단계에서 프로젝트 화면을 연결합니다.
                            </p>
                        </button>

                        <button
                            className="rounded-xl border border-slate-200 bg-white p-6 text-left opacity-60"
                            type="button"
                            disabled
                        >
                            <h3 className="text-lg font-bold text-slate-900">
                                Task
                            </h3>
                            <p className="mt-2 text-sm text-slate-500">
                                프로젝트 이후 태스크 칸반 화면을 구성합니다.
                            </p>
                        </button>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default DashboardPage;