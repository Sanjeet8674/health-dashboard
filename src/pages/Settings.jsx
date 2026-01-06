import DarkToggle from "../components/DarkToggle";

export default function Settings() {
    return (
        <div className="max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-slate-800 dark:text-white">Settings</h1>

            <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-700 pb-6">
                    <div>
                        <h3 className="font-bold text-slate-700 dark:text-slate-200">Appearance</h3>
                        <p className="text-sm text-slate-400">Customize how the app looks</p>
                    </div>
                    <DarkToggle />
                </div>

                <div className="flex justify-between items-center">
                    <div>
                        <h3 className="font-bold text-slate-700 dark:text-slate-200">Notifications</h3>
                        <p className="text-sm text-slate-400">Manage your email and push notifications</p>
                    </div>
                    <button className="text-blue-600 font-semibold text-sm">Manage</button>
                </div>
            </div>
        </div>
    );
}
