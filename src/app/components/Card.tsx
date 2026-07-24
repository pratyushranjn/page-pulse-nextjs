interface CardProps {
  title: string;
  value: string | number;
  large?: boolean;
  className?: string;
}

export default function Card({
  title,
  value,
  large = false,
  className = "",
}: CardProps) {
  return (
    <div
      className={`rounded-lg border border-slate-700 bg-slate-800 p-5 transition hover:border-blue-500 ${
        large ? "md:col-span-2 lg:col-span-3" : ""
      } ${className}`}
    >
      <p className="text-sm text-slate-400">{title}</p>

      <p className="mt-2 break-words text-xl font-bold text-white">
        {value}
      </p>
    </div>
  );
}

export function ResponseTimeCard({ time }: { time: number }) {
  const badge = getResponseBadge(time);

  return (
    <div
      className={`rounded-lg border p-5 transition hover:border-blue-500 ${badge.card}`}
    >
      <p className="text-sm text-slate-400">
        Response Time
      </p>

      <div className="mt-3 flex items-center justify-between">
        <p className="text-xl font-bold text-white">
          {time} ms
        </p>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${badge.badge}`}
        >
          {badge.label}
        </span>
      </div>
    </div>
  );
}


export function getStatusColor(status: number) {
  if (status >= 200 && status < 300)
    return "border-green-500 bg-green-900/20";

  if (status >= 300 && status < 400)
    return "border-yellow-500 bg-yellow-900/20";

  return "border-red-500 bg-red-900/20";
}

function getResponseBadge(time: number) {
  if (time < 300) {
    return {
      label: "Excellent",
      badge: "bg-green-600 text-white",
      card: "border-green-500 bg-green-900/20",
    };
  }

  if (time <= 1000) {
    return {
      label: "Average",
      badge: "bg-yellow-500 text-black",
      card: "border-yellow-500 bg-yellow-900/20",
    };
  }

  return {
    label: "Slow",
    badge: "bg-red-600 text-white",
    card: "border-red-500 bg-red-900/20",
  };
}