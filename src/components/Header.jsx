export default function Header() {
    return (
        <div className="flex justify-between items-start mb-8">
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
                    Track Your Health, <br />
                    John.
                </h1>
            </div>
            <div className="flex flex-col items-end">
                <div className="text-sm text-slate-500 mb-1">Your Points</div>
                <div className="text-2xl font-bold text-slate-900 dark:text-white border px-3 py-1 rounded-lg bg-white dark:bg-slate-800 shadow-sm">
                    2,500
                </div>
            </div>
        </div>
    );
}
