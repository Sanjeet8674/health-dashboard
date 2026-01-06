import Header from "../components/Header";
import ExerciseTrackingCard from "../components/ExerciseTrackingCard";
import SleepCard from "../components/SleepCard";
import { HydrationCard, SimpleCard, NutritionCard } from "../components/Widgets";

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      <Header />

      <div className="grid grid-cols-1 xl:grid-cols-[2.5fr_1fr] gap-10">
        {/* Main Column */}
        <div className="flex flex-col gap-8">
          <ExerciseTrackingCard />
          <SleepCard />
        </div>

        {/* Side Column */}
        <div className="flex flex-col gap-8">
          {/* Fixed Layout: Merged Points into a cleaner card or kept distinct but nice */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 rounded-[2rem] shadow-lg text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path></svg>
            </div>
            <div className="relative z-10">
              <div className="text-blue-100 text-sm font-medium mb-1">Total Points</div>
              <div className="text-4xl font-bold mb-4">2,500</div>
              <div className="w-full bg-blue-500/30 rounded-full h-1.5 mb-2">
                <div className="bg-white h-1.5 rounded-full w-3/4"></div>
              </div>
              <div className="text-xs text-blue-200 text-right cursor-pointer hover:text-white transition-colors">View Rewards →</div>
            </div>
          </div>

          <HydrationCard />

          <SimpleCard title="Vaccinations" subtitle="Vitals, Tests & Imaging" buttonText="View All" />

          <div className="bg-white dark:bg-slate-800 p-8 rounded-[2rem] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-none">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-slate-800 dark:text-slate-100">Nutrition</h3>
              <button className="text-green-500 text-sm font-bold flex items-center hover:bg-green-50 px-2 py-1 rounded-lg transition-colors">
                <span className="text-lg mr-1">+</span> Log
              </button>
            </div>
            <NutritionCard title="Fruits" percentage="60%" color="bg-indigo-500" />
            <NutritionCard title="Veggies" percentage="40%" color="bg-emerald-500" />
            <NutritionCard title="Proteins" percentage="75%" color="bg-orange-500" />
          </div>
        </div>
      </div>
    </div>
  );
}
