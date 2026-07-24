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
                    <h2 className="text-xl font-bold text-slate-900">
                        로그인 성공
                    </h2>
                    <p className="mt-2 text-slate-600">
                        다음 단계에서 Workspace 목록 조회와 생성 기능을 연결합니다.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default DashboardPage;