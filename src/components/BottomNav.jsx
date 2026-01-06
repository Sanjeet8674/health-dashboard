import { FiHome, FiActivity, FiUser } from "react-icons/fi";

export default function BottomNav() {
  return (
    <div className="fixed bottom-0 w-full bg-white dark:bg-slate-800 flex justify-around py-3">
      <FiHome /><FiActivity /><FiUser />
    </div>
  );
}
