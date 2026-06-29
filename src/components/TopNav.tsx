interface TopNavProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

export default function TopNav({
  searchQuery,
  onSearchChange,
  sidebarOpen,
  onToggleSidebar,
}: TopNavProps) {

  return (
    <header
      className={`${
        sidebarOpen ? "w-[calc(100%-16rem)]" : "w-full"
      } fixed top-0 h-16 bg-surface/80 backdrop-blur-md flex justify-between items-center px-4 sm:px-6 lg:px-8 z-40 border-b border-outline-variant/30 transition-all duration-300`}
    >
      {/* Left Side - Menu Button & Search */}
      <div className="flex items-center gap-3 flex-1 max-w-2xl">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2 text-on-surface-variant hover:text-secondary transition-colors"
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
        >
          <span className="material-symbols-outlined">menu</span>
        </button>

        {/* Search */}
        <div className="relative w-full group">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            className="w-full bg-surface-container-low border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-secondary/20 transition-all outline-none"
            placeholder="Search inventory, SKU, or orders..."
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 sm:gap-4">
        <button className="bg-secondary text-on-secondary px-3 sm:px-4 py-2 rounded-lg font-medium text-sm sm:text-base flex items-center gap-1.5 sm:gap-2 hover:opacity-90 transition-all">
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'opsz' 18" }}
          >
            add
          </span>
          <span className="hidden sm:inline">Quick Action</span>
        </button>
        <button className="relative text-on-surface-variant hover:text-secondary transition-colors p-2">
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1 right-1 w-2 h-2 bg-error rounded-full"></span>
        </button>
        <div className="flex items-center gap-2 sm:gap-3 border-l pl-3 sm:pl-4 border-outline-variant/30">
          <div className="text-right hidden xs:block sm:block">
            <p className="text-sm font-bold leading-tight">Alex Sterling</p>
            <p className="text-[11px] font-semibold text-on-surface-variant">
              Inventory Manager
            </p>
          </div>
          <img
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-secondary-container object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBo5mCoZN5UbFwi9AcrTnvOtYIpxTJWVqrwdA4IOKKXVzk1U-pPt1TOsATIQp2PFgogv484ukscXaSlbd_oa8IgfSGmMFYXwtcx-FON4I93zoPTZX2CDjLRAm6D8lnnpkH-L1jutrFH-blgXN3AgRvJwRhjLAYjcH_9Q2TBuFIkkByjOtg_3KQRqsBPf7n-rVuHkqFAYTAjx4z9_w46kxUuPUt1pk0jCplJvVHpLJBjrnO-LAj8Uwp59Hae_A18EEFu5yrPU8kviQ-m"
            alt="Profile avatar"
          />
        </div>
      </div>
    </header>
  );
}