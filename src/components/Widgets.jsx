import { useHealth } from '../context/HealthContext';

export function HydrationCard() {
    const { waterIntake, logWater } = useHealth();

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-none relative overflow-hidden group">
            {/* Background gradient */}
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-blue-50 rounded-full blur-3xl pointer-events-none dark:opacity-10"></div>

            <h3 className="font-bold text-slate-800 dark:text-slate-100 mb-1 relative z-10">Hydration</h3>
            <p className="text-xs text-slate-400 mb-6 font-medium">Average Weekly Intake (cc)</p>

            <div className="flex items-center justify-between relative z-10">
                <div className="flex flex-col items-start gap-4">
                    <div className="text-green-500 text-xs font-bold bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded-lg">
                        ↗ 20% Higher
                    </div>
                    <button
                        onClick={logWater}
                        className="flex items-center text-blue-600 dark:text-blue-400 font-bold text-sm bg-blue-50 dark:bg-blue-900/20 px-3 py-2 rounded-full hover:bg-blue-100 transition-colors"
                    >
                        <span className="text-lg mr-2 leading-none">+</span> Log Water
                    </button>
                </div>

                {/* Circular indicator */}
                <div className="relative w-20 h-20 flex items-center justify-center">
                    {/* Outer ring */}
                    <div className="absolute inset-0 rounded-full border-[6px] border-slate-100 dark:border-slate-700"></div>
                    {/* Progress ring (partial) */}
                    <div className="absolute inset-0 rounded-full border-[6px] border-blue-500 border-l-transparent border-b-transparent transform -rotate-45"></div>

                    <div className="text-center">
                        <span className="text-2xl font-extrabold text-slate-900 dark:text-white block leading-none">{waterIntake}</span>
                        {/* <span className="text-[10px] text-slate-400 font-medium">cc</span> */}
                    </div>
                </div>
            </div>
        </div>
    )
}

export function SimpleCard({ title, subtitle, buttonText }) {
    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-none flex flex-col justify-between min-h-[140px]">
            <div>
                <h3 className="font-bold text-slate-800 dark:text-slate-100">{title}</h3>
                {subtitle && <p className="text-xs text-slate-400 mt-1 font-medium">{subtitle}</p>}
            </div>
            <button className="self-end bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 text-xs font-bold px-4 py-2 rounded-full hover:bg-slate-200 transition-colors">
                {buttonText || "View All"}
            </button>
        </div>
    )
}

export function NutritionCard({ title, percentage, color = "bg-blue-600" }) {
    return (
        <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
                <span className="font-bold text-slate-700 dark:text-slate-200">{title}</span>
                <span className="text-[10px] font-bold text-green-500 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded">
                    ↗ 10% Lower
                </span>
            </div>
            <div className="h-3 w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full`} style={{ width: percentage }}></div>
            </div>
        </div>
    )
}
