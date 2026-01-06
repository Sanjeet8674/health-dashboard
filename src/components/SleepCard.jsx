import { LineChart, Line, XAxis, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
    { day: 'Sun', hours: 6 },
    { day: 'Mon', hours: 7.5 },
    { day: 'Tues', hours: 6.5 },
    { day: 'Wed', hours: 8 },
    { day: 'Thurs', hours: 7 },
    { day: 'Fri', hours: 8.5 },
    { day: 'Sat', hours: 8 },
];

export default function SleepCard() {
    return (
        <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-none col-span-2 relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-50 rounded-full blur-3xl pointer-events-none dark:opacity-10"></div>

            <div className="flex justify-between items-center mb-8 relative z-10">
                <h3 className="font-bold text-lg text-slate-800 dark:text-slate-100">Sleep</h3>
                <span className="text-xs font-semibold text-slate-400 bg-slate-100 dark:bg-slate-700 px-3 py-1 rounded-full">Current Week</span>
            </div>

            <div className="grid grid-cols-[1fr_180px] gap-10 relative z-10">
                <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <XAxis
                                dataKey="day"
                                axisLine={false}
                                tickLine={false}
                                tick={{ fontSize: 11, fill: '#94a3b8', fontWeight: 500 }}
                                dy={10}
                                interval={0}
                            />
                            <Tooltip
                                contentStyle={{
                                    borderRadius: '12px',
                                    border: 'none',
                                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                                    backgroundColor: '#1e293b',
                                    color: '#fff'
                                }}
                            />
                            <Line
                                type="natural"
                                dataKey="hours"
                                stroke="#4338ca"
                                strokeWidth={4}
                                dot={{ fill: '#4338ca', strokeWidth: 0, r: 4 }}
                                activeDot={{ r: 6, strokeWidth: 0 }}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex flex-col justify-center items-center text-center bg-slate-50 dark:bg-slate-700/50 rounded-2xl p-4">
                    <div className="mb-4 group cursor-pointer">
                        <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mx-auto mb-2 group-hover:bg-indigo-200 transition-colors">
                            <span className="text-indigo-600 text-2xl font-bold">+</span>
                        </div>
                        <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">Log Session</div>
                    </div>
                    <div className="mt-2 flex items-center text-green-500 text-xs font-bold bg-green-50 dark:bg-green-900/20 px-3 py-1 rounded-full">
                        <span className="mr-1 text-base">↗</span> 20% More REM
                    </div>
                </div>
            </div>
        </div>
    );
}
