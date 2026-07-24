import { useState } from "react";
import type { FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { signup } from "../features/auth/authApi";

function SignupPage() {
    const navigate = useNavigate();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        try {
            await signup({
                name,
                email,
                password,
            });

            alert("회원가입이 완료되었습니다.");
            navigate("/login");
        } catch {
            alert("회원가입에 실패했습니다.");
        }
    };

    return (
        <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
            <section className="w-full max-w-md rounded-2xl bg-white p-8 shadow">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-slate-900">TaskFlow</h1>
                    <p className="mt-2 text-sm text-slate-500">
                        새 계정을 생성하고 워크스페이스를 시작하세요
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
                        이름
                        <input
                            className="rounded-lg border border-slate-300 px-3 py-2 focus:border-slate-900"
                            type="text"
                            value={name}
                            onChange={(event) => setName(event.target.value)}
                            placeholder="홍길동"
                            required
                        />
                    </label>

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
                        회원가입
                    </button>
                </form>

                <button
                    className="mt-5 w-full text-sm font-medium text-slate-600 underline"
                    type="button"
                    onClick={() => navigate("/login")}
                >
                    이미 계정이 있나요? 로그인
                </button>
            </section>
        </main>
    );
}

export default SignupPage;