export default function PremiumCard({ title, value, gradient }) {
  return (
    <div className={`p-5 rounded-2xl text-white bg-gradient-to-r ${gradient}`}>
      <p>{title}</p>
      <h2 className="text-3xl font-bold">{value}</h2>
    </div>
  );
}
