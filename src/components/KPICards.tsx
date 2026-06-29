import type { KPIData } from "@/lib/supabase";

interface KPICardsProps {
  data: KPIData;
  loading: boolean;
}

interface KPICardProps {
  icon: string;
  iconBgClass: string;
  iconColorClass: string;
  badgeText: string;
  badgeBgClass: string;
  badgeTextClass: string;
  label: string;
  value: string;
  loading: boolean;
}

function KPICard({
  icon,
  iconBgClass,
  iconColorClass,
  badgeText,
  badgeBgClass,
  badgeTextClass,
  label,
  value,
  loading,
}: KPICardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-6 premium-shadow border border-outline-variant/10 flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-2 ${iconBgClass} rounded-lg`}>
          <span className={`material-symbols-outlined ${iconColorClass}`}>
            {icon}
          </span>
        </div>
        <span
          className={`text-[11px] font-semibold tracking-[0.05em] px-2 py-0.5 ${badgeBgClass} ${badgeTextClass} rounded-full`}
        >
          {badgeText}
        </span>
      </div>
      <p className="text-on-surface-variant text-[12px] font-medium tracking-[0.02em] mb-1 uppercase">
        {label}
      </p>
      {loading ? (
        <div className="h-10 bg-surface-container-high rounded-lg animate-pulse" />
      ) : (
        <h3 className="text-[32px] leading-[40px] tracking-[-0.02em] font-semibold text-primary">
          {value}
        </h3>
      )}
    </div>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000) {
    const k = num / 1000;
    return k % 1 === 0 ? `${k}k` : `${k.toFixed(1)}k`;
  }
  return num.toLocaleString();
}

export default function KPICards({ data, loading }: KPICardsProps) {
  const cards: Omit<KPICardProps, "loading">[] = [
    {
      icon: "inventory_2",
      iconBgClass: "bg-secondary-container/20",
      iconColorClass: "text-secondary",
      badgeText: "+4.2%",
      badgeBgClass: "bg-secondary-container",
      badgeTextClass: "text-on-secondary-container",
      label: "Total Products",
      value: data.total_products.toLocaleString(),
    },
    {
      icon: "layers",
      iconBgClass: "bg-secondary-container/20",
      iconColorClass: "text-secondary",
      badgeText: "+12k",
      badgeBgClass: "bg-secondary-container",
      badgeTextClass: "text-on-secondary-container",
      label: "Total Stock",
      value: formatNumber(data.total_stock),
    },
    {
      icon: "warning",
      iconBgClass: "bg-error-container/20",
      iconColorClass: "text-error",
      badgeText: "8 Action",
      badgeBgClass: "bg-error-container",
      badgeTextClass: "text-on-error-container",
      label: "Low Stock",
      value: data.low_stock.toString(),
    },
    {
      icon: "dangerous",
      iconBgClass: "bg-on-error-container/10",
      iconColorClass: "text-error",
      badgeText: "Critical",
      badgeBgClass: "bg-on-error-container",
      badgeTextClass: "text-error-container",
      label: "Out of Stock",
      value: data.out_of_stock.toString(),
    },
    {
      icon: "trending_up",
      iconBgClass: "bg-secondary-container/20",
      iconColorClass: "text-secondary",
      badgeText: "Active",
      badgeBgClass: "bg-secondary-container",
      badgeTextClass: "text-on-secondary-container",
      label: "Stock In Today",
      value: data.stock_in_today.toString(),
    },
    {
      icon: "trending_down",
      iconBgClass: "bg-secondary-container/20",
      iconColorClass: "text-secondary",
      badgeText: "Busy",
      badgeBgClass: "bg-secondary-container",
      badgeTextClass: "text-on-secondary-container",
      label: "Stock Out Today",
      value: data.stock_out_today.toString(),
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6 mb-8">
      {cards.map((card) => (
        <KPICard key={card.label} {...card} loading={loading} />
      ))}
    </div>
  );
}
