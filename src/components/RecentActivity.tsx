import type { Activity } from "@/lib/supabase";

interface RecentActivityProps {
  activities: Activity[];
  loading: boolean;
}

function getTimeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} mins ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours} hour${hours > 1 ? "s" : ""} ago`;
  const days = Math.floor(hours / 24);
  return `${days} day${days > 1 ? "s" : ""} ago`;
}

function getActivityStyle(type: Activity["type"]) {
  switch (type) {
    case "stock_in":
      return {
        bgClass: "bg-secondary-container/30",
        iconClass: "text-secondary",
        icon: "input",
      };
    case "stock_out":
      return {
        bgClass: "bg-on-error-container/10",
        iconClass: "text-error",
        icon: "output",
      };
    case "adjustment":
      return {
        bgClass: "bg-tertiary-container/30",
        iconClass: "text-tertiary-fixed-dim",
        icon: "tune",
      };
  }
}

export default function RecentActivity({
  activities,
  loading,
}: RecentActivityProps) {
  return (
    <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-4 sm:p-6 premium-shadow border border-outline-variant/10 flex flex-col h-[350px] sm:h-[400px]">
      <h4 className="text-lg font-medium text-primary-container mb-6">
        Recent Activity
      </h4>

      <div className="flex-1 space-y-6 overflow-y-auto pr-2 hide-scrollbar">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-4 items-start animate-pulse">
                <div className="w-10 h-10 rounded-full bg-surface-container-high shrink-0" />
                <div className="flex-1">
                  <div className="h-4 bg-surface-container-high rounded mb-2 w-3/4" />
                  <div className="h-3 bg-surface-container-high rounded w-1/2" />
                </div>
              </div>
            ))
          : activities.map((activity) => {
              const style = getActivityStyle(activity.type);
              return (
                <div key={activity.id} className="flex gap-4 items-start">
                  <div
                    className={`w-10 h-10 rounded-full ${style.bgClass} flex items-center justify-center shrink-0`}
                  >
                    <span
                      className={`material-symbols-outlined ${style.iconClass}`}
                      style={{ fontVariationSettings: "'opsz' 20" }}
                    >
                      {style.icon}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-on-surface">
                      <strong>{activity.description}:</strong>{" "}
                      {Math.abs(activity.quantity)}x {activity.product_name}
                    </p>
                    <p className="text-[12px] font-medium tracking-[0.02em] text-on-surface-variant">
                      {getTimeAgo(activity.created_at)} • {activity.location}
                    </p>
                  </div>
                </div>
              );
            })}
      </div>

      <button className="mt-6 text-secondary font-bold text-sm text-center hover:underline">
        View All Movements
      </button>
    </div>
  );
}
