import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/authStore";

interface HeaderAction {
    label: string;
    path?: string;
    onClick?: () => void;
    variant?: "default" | "danger";
}

interface AppHeaderProps {
    subtitle: string;
    actions?: HeaderAction[];
}

function AppHeader({ subtitle, actions = [] }: AppHeaderProps) {
    const navigate = useNavigate();
    const clearTokens = useAuthStore((state) => state.clearTokens);

    const handleLogout = () => {
        clearTokens();
        navigate("/login");
    };

    const getButtonClassName = (variant: HeaderAction["variant"]) => {
        if (variant === "danger") {
            return "rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600";
        }

        return "rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100";
    };

    return (
        <header className="border-b bg-white">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <div>
                    <h1
                        className="cursor-pointer text-2xl font-bold text-slate-900"
                        onClick={() => navigate("/dashboard")}
                    >
                        TaskFlow
                    </h1>
                    <p className="text-sm text-slate-500">{subtitle}</p>
                </div>

                <div className="flex items-center gap-3">
                    {actions.map((action) => (
                        <button
                            key={action.label}
                            className={getButtonClassName(action.variant)}
                            type="button"
                            onClick={() => {
                                if (action.onClick) {
                                    action.onClick();
                                    return;
                                }

                                if (action.path) {
                                    navigate(action.path);
                                }
                            }}
                        >
                            {action.label}
                        </button>
                    ))}

                    <button
                        className={getButtonClassName("danger")}
                        type="button"
                        onClick={handleLogout}
                    >
                        로그아웃
                    </button>
                </div>
            </div>
        </header>
    );
}

export default AppHeader;