import { Search, Bell, User } from "lucide-react";
import { Input } from "./ui/input";

export function Header() {
  return (
    <header className="h-16 bg-white border-b border-[#E5E5E5] flex items-center justify-between px-8 fixed top-0 left-64 right-0 z-10">
      {/* Search Bar */}
      <div className="flex-1 max-w-xl relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999999]" />
        <Input
          type="text"
          placeholder="Search products, orders, customers..."
          className="pl-10 bg-[#F9F9F9] border-none rounded-lg"
        />
      </div>

      {/* Admin Actions */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-[#F9F9F9] rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-[#666666]" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-[#D4AF37] rounded-full"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-[#E5E5E5]">
          <div className="text-right">
            <p className="text-sm text-[#333333]">Admin</p>
            <p className="text-xs text-[#999999]">Super User</p>
          </div>
          <div className="w-9 h-9 rounded-full bg-[#D4AF37] flex items-center justify-center">
            <User className="w-5 h-5 text-[#333333]" />
          </div>
        </div>
      </div>
    </header>
  );
}
