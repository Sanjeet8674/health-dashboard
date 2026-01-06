import { FiHome, FiActivity, FiFileText, FiCompass, FiSettings, FiLogOut, FiUsers } from "react-icons/fi";
import { FaHeartbeat } from "react-icons/fa";
import { NavLink } from "react-router-dom";

export default function Sidebar() {
    const menuItems = [
        { icon: <FiHome />, label: "Dashboard", path: "/" },
        { icon: <FiActivity />, label: "My Health Tracking", path: "/tracking" },
        { icon: <FiFileText />, label: "Assessments", path: "/assessments" },
        { icon: <FaHeartbeat />, label: "Road To Wellness", path: "/wellness" },
        { icon: <FiUsers />, label: "Community", path: "/community" },
        { icon: <FiCompass />, label: "Discover", path: "/discover" },
        { icon: <FiSettings />, label: "Settings", path: "/settings" },
    ];

    return (
        <div className="w-72 h-screen bg-white/50 dark:bg-slate-900/50 backdrop-blur-xl flex flex-col p-8 border-r border-slate-100 dark:border-slate-800 sticky top-0">
            {/* Profile / Brand */}
            <div className="flex flex-col items-center mb-12">
                <div className="w-20 h-20 rounded-full overflow-hidden p-1 bg-white shadow-lg mb-4 cursor-pointer hover:scale-105 transition-transform">
                    <img className="rounded-full w-full h-full object-cover" src="/assets/profile.jpg" alt="User" />
                </div>
            </div>

            <nav className="flex-1 space-y-3">
                {menuItems.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.path}
                        className={({ isActive }) => `flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all duration-300 group ${isActive
                            ? "bg-white dark:bg-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] text-slate-900 dark:text-white translate-x-2"
                            : "text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-white/50 dark:hover:bg-slate-800/50"
                            }`}
                    >
                        {({ isActive }) => (
                            <>
                                <span className={`text-xl ${isActive ? "text-blue-600 dark:text-blue-400" : "group-hover:text-blue-500"}`}>{item.icon}</span>
                                <span className="font-semibold text-sm tracking-wide">{item.label}</span>
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            <div className="mt-auto space-y-2">
                <div className="flex items-center gap-4 p-4 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer transition-colors hover:bg-white/50 rounded-xl">
                    <span className="text-xl font-bold">+</span>
                    <span className="font-semibold text-sm">Manage Devices</span>
                </div>
                <div className="flex items-center gap-4 p-4 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer transition-colors hover:bg-white/50 rounded-xl">
                    <span className="text-xl"><FiLogOut /></span>
                    <span className="font-semibold text-sm">Log Out</span>
                </div>
            </div>
        </div>
    );
}
