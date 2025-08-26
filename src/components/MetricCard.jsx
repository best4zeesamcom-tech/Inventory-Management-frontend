const MetricCard = ({ title, value, color = 'bg-gray-200', icon }) => {
  return (
    <div className={`${color} rounded-lg shadow p-6 flex items-center text-white h-190 w-100 flex-col justify-center`}>
      {icon && <div className="text-4xl mb-4">{icon}</div>}
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
};

export default MetricCard;
