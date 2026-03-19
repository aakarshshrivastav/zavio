import { Package, ShoppingCart, Users, Megaphone, HeadphonesIcon } from "lucide-react";
import { NavLink } from "react-router";

const navItems = [
  { path: "/inventory", label: "Inventory", icon: Package },
  { path: "/orders", label: "Orders", icon: ShoppingCart },
  { path: "/customers", label: "Customers", icon: Users },
  { path: "/promotions", label: "Promotions", icon: Megaphone },
  { path: "/support", label: "Support", icon: HeadphonesIcon },
];

export function Sidebar() {
  return (
    <aside className="w-64 bg-[#333333] text-[#F9F9F9] h-screen flex flex-col fixed left-0 top-0">
      {/* Brand */}
      <div className="px-6 py-8 border-b border-[#444444]">
        <h1 className="tracking-[0.3em] text-[#D4AF37]">ZAVIO</h1>
        <p className="text-xs text-[#999999] mt-1 tracking-wider">ADMIN PORTAL</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  isActive
                    ? "bg-[#D4AF37] text-[#333333]"
                    : "text-[#F9F9F9] hover:bg-[#444444]"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm tracking-wide">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-[#444444] text-xs text-[#999999]">
        © 2026 ZAVIO
      </div>
    </aside>
  );
}
