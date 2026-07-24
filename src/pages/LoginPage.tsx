import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../features/auth/authApi";
import { useAuthStore } from "../stores/authStore";

function LoginPage() {
    const navigate = useNavigate();
    const setTokens = useAuthStore((state) => state.setTokens);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            const response = await login({
                email,
                password,
            });

            setTokens(response.data.accessToken, response.data.refreshToken);

            navigate("/dashboard");
        } catch {
            alert("로그인에 실패했습니다.");
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-slate-900">TaskFlow</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        프로젝트와 태스크를 관리하는 협업 도구
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                        이메일
                        <input
                            className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            placeholder="test@example.com"
                            required
                        />
                    </label>

                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                        비밀번호
                        <input
                            className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            placeholder="비밀번호"
                            required
                        />
                    </label>

                    <button
                        className="mt-2 rounded-lg bg-slate-900 px-4 py-2.5 font-semibold text-white hover:bg-slate-700"
                        type="submit"
                    >
                        로그인
                    </button>
                </form>

                <button
                    className="mt-5 w-full text-sm font-medium text-slate-600 underline"
                    type="button"
                    onClick={() => navigate("/signup")}
                >
                    계정이 없나요? 회원가입
                </button>
            </section>
        </main>
    );
}

export default LoginPage;