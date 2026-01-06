import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function Layout() {
    return (
        <div className="flex min-h-screen bg-[#F6F7FB] dark:bg-slate-950 font-sans text-slate-900">
            <Sidebar />
            <main className="flex-1 p-10 h-screen overflow-y-auto w-full">
                <Outlet />
            </main>
        </div>
    );
}
