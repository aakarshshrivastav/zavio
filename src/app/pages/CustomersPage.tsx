import { useState } from "react";
import { X } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "../components/ui/sheet";

const customersData = [
  { id: 1, name: "Emma Thompson", email: "emma.t@email.com", totalSpend: "$45,200", orders: 12, tag: "VIP" },
  { id: 2, name: "James Wilson", email: "james.w@email.com", totalSpend: "$8,900", orders: 2, tag: "Repeat" },
  { id: 3, name: "Sophia Martinez", email: "sophia.m@email.com", totalSpend: "$23,100", orders: 1, tag: "First-time" },
  { id: 4, name: "Oliver Brown", email: "oliver.b@email.com", totalSpend: "$67,800", orders: 24, tag: "VIP" },
  { id: 5, name: "Isabella Davis", email: "isabella.d@email.com", totalSpend: "$15,500", orders: 5, tag: "Repeat" },
  { id: 6, name: "Liam Johnson", email: "liam.j@email.com", totalSpend: "$92,300", orders: 38, tag: "Reseller" },
  { id: 7, name: "Ava Garcia", email: "ava.g@email.com", totalSpend: "$11,300", orders: 3, tag: "Repeat" },
  { id: 8, name: "Noah Rodriguez", email: "noah.r@email.com", totalSpend: "$28,900", orders: 1, tag: "First-time" },
];

const tagConfig = {
  "First-time": "bg-blue-50 text-blue-700 border-blue-200",
  "Repeat": "bg-green-50 text-green-700 border-green-200",
  "VIP": "bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/30",
  "Reseller": "bg-purple-50 text-purple-700 border-purple-200",
};

const recentOrders = [
  { id: "ORD-2026-1847", amount: "$12,450", date: "Mar 18, 2026", status: "Pending" },
  { id: "ORD-2026-1823", amount: "$8,900", date: "Mar 10, 2026", status: "Delivered" },
  { id: "ORD-2026-1801", amount: "$15,200", date: "Feb 28, 2026", status: "Delivered" },
];

export function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState<typeof customersData[0] | null>(null);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="tracking-wide text-[#333333]">Customer Management</h1>
        <p className="text-sm text-[#999999] mt-1">Manage customer relationships and insights</p>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F9F9F9] border-b border-[#E5E5E5]">
              <tr>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Name</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Email</th>
                <th className="text-right px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Total Spend</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Orders</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Tag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {customersData.map((customer) => (
                <tr 
                  key={customer.id} 
                  className="hover:bg-[#FAFAFA] transition-colors cursor-pointer"
                  onClick={() => setSelectedCustomer(customer)}
                >
                  <td className="px-6 py-4 text-sm text-[#333333]">{customer.name}</td>
                  <td className="px-6 py-4 text-sm text-[#666666]">{customer.email}</td>
                  <td className="px-6 py-4 text-sm text-right text-[#333333]">{customer.totalSpend}</td>
                  <td className="px-6 py-4 text-sm text-center text-[#666666]">{customer.orders}</td>
                  <td className="px-6 py-4 text-center">
                    <Badge className={`${tagConfig[customer.tag as keyof typeof tagConfig]} border`}>
                      {customer.tag}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Sheet */}
      <Sheet open={!!selectedCustomer} onOpenChange={() => setSelectedCustomer(null)}>
        <SheetContent className="w-[400px] bg-white">
          <SheetHeader>
            <SheetTitle className="text-[#333333]">Customer Details</SheetTitle>
          </SheetHeader>
          
          {selectedCustomer && (
            <div className="mt-6 space-y-6">
              {/* Profile */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm tracking-wider text-[#999999] uppercase">Profile</h3>
                  <Badge className={`${tagConfig[selectedCustomer.tag as keyof typeof tagConfig]} border`}>
                    {selectedCustomer.tag}
                  </Badge>
                </div>
                <div>
                  <p className="text-lg text-[#333333]">{selectedCustomer.name}</p>
                  <p className="text-sm text-[#666666]">{selectedCustomer.email}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#F9F9F9] rounded-lg p-4">
                  <p className="text-xs text-[#666666] uppercase tracking-wider">Total Spend</p>
                  <p className="text-xl text-[#D4AF37] mt-1">{selectedCustomer.totalSpend}</p>
                </div>
                <div className="bg-[#F9F9F9] rounded-lg p-4">
                  <p className="text-xs text-[#666666] uppercase tracking-wider">Total Orders</p>
                  <p className="text-xl text-[#333333] mt-1">{selectedCustomer.orders}</p>
                </div>
              </div>

              {/* Address */}
              <div className="space-y-3">
                <h3 className="text-sm tracking-wider text-[#999999] uppercase">Shipping Address</h3>
                <div className="bg-[#F9F9F9] rounded-lg p-4 text-sm text-[#666666]">
                  <p>123 Luxury Avenue</p>
                  <p>Manhattan, NY 10001</p>
                  <p>United States</p>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="space-y-3">
                <h3 className="text-sm tracking-wider text-[#999999] uppercase">Recent Orders</h3>
                <div className="space-y-2">
                  {recentOrders.map((order) => (
                    <div 
                      key={order.id} 
                      className="bg-[#F9F9F9] rounded-lg p-4 flex items-center justify-between"
                    >
                      <div>
                        <p className="text-sm text-[#333333]">{order.id}</p>
                        <p className="text-xs text-[#666666] mt-1">{order.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-[#333333]">{order.amount}</p>
                        <p className="text-xs text-[#666666] mt-1">{order.status}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </div>
  );
}
