import type { ReactNode } from "react";
import AppHeader from "./AppHeader";

interface HeaderAction {
    label: string;
    path?: string;
    onClick?: () => void;
    variant?: "default" | "danger";
}

interface PageLayoutProps {
    subtitle: string;
    actions?: HeaderAction[];
    children: ReactNode;
}

function PageLayout({ subtitle, actions = [], children }: PageLayoutProps) {
    return (
        <main className="min-h-screen bg-slate-100">
            <AppHeader subtitle={subtitle} actions={actions} />
            {children}
        </main>
    );
}

export default PageLayout;