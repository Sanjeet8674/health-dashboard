export default function Community() {
    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-slate-800 dark:text-white">Community</h1>
            <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-sm">
                <p className="text-slate-500">Connect with other users and join challenges.</p>

                <div className="grid grid-cols-3 gap-6 mt-8">
                    <div className="bg-orange-50 dark:bg-orange-900/20 p-6 rounded-2xl text-center">
                        <div className="text-3xl mb-2">🏃</div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-200">Weekly Run</h3>
                        <p className="text-xs text-slate-500 mt-1">Join 500+ members</p>
                        <button className="mt-4 bg-orange-500 text-white text-xs font-bold px-4 py-2 rounded-full">Join</button>
                    </div>
                    <div className="bg-purple-50 dark:bg-purple-900/20 p-6 rounded-2xl text-center">
                        <div className="text-3xl mb-2">🧘</div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-200">Yoga Daily</h3>
                        <p className="text-xs text-slate-500 mt-1">Live at 7 AM</p>
                        <button className="mt-4 bg-purple-500 text-white text-xs font-bold px-4 py-2 rounded-full">Join</button>
                    </div>
                    <div className="bg-green-50 dark:bg-green-900/20 p-6 rounded-2xl text-center">
                        <div className="text-3xl mb-2">🥗</div>
                        <h3 className="font-bold text-slate-800 dark:text-slate-200">Healthy Eating</h3>
                        <p className="text-xs text-slate-500 mt-1">Share recipes</p>
                        <button className="mt-4 bg-green-500 text-white text-xs font-bold px-4 py-2 rounded-full">View</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
