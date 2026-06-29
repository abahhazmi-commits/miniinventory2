import { useState } from "react";
import { navItems, flowItems, adminItems } from "@/data/dummyData";

interface NavItemProps {
  icon: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

function NavItem({ icon, label, active, onClick }: NavItemProps) {
  return (
    <a
      href="#"
      onClick={(e) => {
        e.preventDefault();
        onClick();
      }}
      className={`flex items-center px-3 py-2.5 rounded-lg transition-all duration-200 ${
        active
          ? "text-secondary font-bold border-r-4 border-secondary bg-secondary-container/20"
          : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
      }`}
    >
      <span className="material-symbols-outlined mr-3">{icon}</span>
      <span className="text-sm">{label}</span>
    </a>
  );
}

export default function Sidebar() {
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <aside className="bg-surface-container-low h-screen w-64 fixed left-0 top-0 flex flex-col py-6 border-r border-outline-variant/30 z-50 lg:z-40">
      {/* Logo */}
      <div className="px-6 mb-8">
        <h1 className="text-2xl font-bold text-primary tracking-tight">
          InventoryPro
        </h1>
        <p className="text-on-surface-variant text-[11px] uppercase tracking-[0.05em] font-semibold opacity-70">
          Enterprise Hub
        </p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 space-y-1 hide-scrollbar">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={activeItem === item.label}
            onClick={() => setActiveItem(item.label)}
          />
        ))}

        {/* Inventory Flow Section */}
        <div className="pt-4 pb-2 px-3 text-xs font-bold text-outline uppercase tracking-widest">
          Inventory Flow
        </div>
        {flowItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={activeItem === item.label}
            onClick={() => setActiveItem(item.label)}
          />
        ))}

        {/* Analytics & Admin Section */}
        <div className="pt-4 pb-2 px-3 text-xs font-bold text-outline uppercase tracking-widest">
          Analytics &amp; Admin
        </div>
        {adminItems.map((item) => (
          <NavItem
            key={item.label}
            icon={item.icon}
            label={item.label}
            active={activeItem === item.label}
            onClick={() => setActiveItem(item.label)}
          />
        ))}
      </nav>

      {/* Upgrade Button */}
      <div className="px-4 mt-auto">
        <button className="w-full bg-secondary text-on-secondary py-3 rounded-xl font-bold transition-all active:opacity-80 hover:opacity-90">
          Upgrade Plan
        </button>
      </div>
    </aside>
  );
}