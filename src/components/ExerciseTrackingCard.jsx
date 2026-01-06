import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useHealth } from '../context/HealthContext';

const data = [
    { day: 'Sun', steps: 4000 },
    { day: 'Mon', steps: 3000 },
    { day: 'Tues', steps: 6000 },
    { day: 'Wed', steps: 5500 },
    { day: 'Thurs', steps: 4500 },
    { day: 'Fri', steps: 8000 },
    { day: 'Sat', steps: 7000 },
];

export default function ExerciseTrackingCard() {
    // Use context for state
    const { steps, logSteps } = useHealth();

    return (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-none col-span-2 relative overflow-hidden">
            {/* Decorative gradient blob */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-50 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none dark:opacity-10"></div>

            <div className="flex justify-between items-center mb-8 relative z-10">
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Exercise Tracking</h3>
                <span className="text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">Current Week</span>
            </div>

            <div className="grid grid-cols-[1fr_180px] gap-10 relative z-10">
                <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data} barCategoryGap={15}>
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 500 }}
                                dy={10}
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    backgroundColor: '#1e293b',
                                    color: '#fff'
                                }}
                            />
                            <Bar dataKey="steps" radius={[20, 20, 20, 20]} barSize={14}>
                                {data.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={index === 5 ? '#10b981' : '#cbd5e1'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex flex-col justify-center items-center text-center bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4">
                    <div className="mb-6 cursor-pointer group" onClick={logSteps}>
                        <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-2 group-hover:bg-green-200 transition-colors">
                            <span className="text-green-500 text-2xl font-bold">+</span>
                        </div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Log Activity</div>
                    </div>

                    <div className="mb-4">
                        <div className="text-4xl font-extrabold text-slate-900 dark:text-white mb-1 transition-all duration-300">{steps.toLocaleString()}</div>
                        <div className="text-xs font-medium text-slate-500">Today's Steps</div>
                    </div>

                    <div className="flex items-center text-green-500 text-xs font-bold bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
                        <span className="mr-1 text-base">↗</span> 20% Increase
                    </div>
                </div>
            </div>
        </div>
    );
}
