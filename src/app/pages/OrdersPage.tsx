import { useState } from "react";
import { Eye, FileText, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";

const ordersData = [
  { id: "ORD-2026-1847", customer: "Emma Thompson", amount: "$12,450", status: "pending", date: "Mar 18, 2026" },
  { id: "ORD-2026-1846", customer: "James Wilson", amount: "$8,900", status: "confirmed", date: "Mar 18, 2026" },
  { id: "ORD-2026-1845", customer: "Sophia Martinez", amount: "$23,100", status: "shipped", date: "Mar 17, 2026" },
  { id: "ORD-2026-1844", customer: "Oliver Brown", amount: "$15,750", status: "delivered", date: "Mar 16, 2026" },
  { id: "ORD-2026-1843", customer: "Isabella Davis", amount: "$6,200", status: "cancelled", date: "Mar 16, 2026" },
  { id: "ORD-2026-1842", customer: "Liam Johnson", amount: "$19,500", status: "delivered", date: "Mar 15, 2026" },
  { id: "ORD-2026-1841", customer: "Ava Garcia", amount: "$11,300", status: "returned", date: "Mar 15, 2026" },
  { id: "ORD-2026-1840", customer: "Noah Rodriguez", amount: "$28,900", status: "shipped", date: "Mar 14, 2026" },
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-orange-50 text-orange-700 border-orange-200" },
  confirmed: { label: "Confirmed", color: "bg-blue-50 text-blue-700 border-blue-200" },
  shipped: { label: "Shipped", color: "bg-purple-50 text-purple-700 border-purple-200" },
  delivered: { label: "Delivered", color: "bg-green-50 text-green-700 border-green-200" },
  cancelled: { label: "Cancelled", color: "bg-red-50 text-red-700 border-red-200" },
  returned: { label: "Returned", color: "bg-gray-50 text-gray-700 border-gray-200" },
};

export function OrdersPage() {
  const [filter, setFilter] = useState("all");

  const filteredOrders = filter === "all" 
    ? ordersData 
    : ordersData.filter(order => order.status === filter);

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="tracking-wide text-[#333333]">Order Management</h1>
        <p className="text-sm text-[#999999] mt-1">Track and manage customer orders</p>
      </div>

      {/* Status Filters */}
      <Tabs value={filter} onValueChange={setFilter}>
        <TabsList className="bg-white border border-[#E5E5E5] p-1">
          <TabsTrigger value="all" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            All Orders
          </TabsTrigger>
          <TabsTrigger value="pending" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            Pending
          </TabsTrigger>
          <TabsTrigger value="confirmed" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            Confirmed
          </TabsTrigger>
          <TabsTrigger value="shipped" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            Shipped
          </TabsTrigger>
          <TabsTrigger value="delivered" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            Delivered
          </TabsTrigger>
          <TabsTrigger value="cancelled" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            Cancelled
          </TabsTrigger>
          <TabsTrigger value="returned" className="data-[state=active]:bg-[#D4AF37] data-[state=active]:text-[#333333]">
            Returned
          </TabsTrigger>
        </TabsList>
      </Tabs>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F9F9F9] border-b border-[#E5E5E5]">
              <tr>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Order ID</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Customer</th>
                <th className="text-right px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Amount</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Status</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Date</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {filteredOrders.map((order) => {
                const statusStyle = statusConfig[order.status as keyof typeof statusConfig];
                return (
                  <tr key={order.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#333333]">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-[#333333]">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-right text-[#333333]">{order.amount}</td>
                    <td className="px-6 py-4 text-center">
                      <Badge className={`${statusStyle.color} border`}>
                        {statusStyle.label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#666666]">{order.date}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 px-2 hover:bg-[#F9F9F9]">
                          <Eye className="w-4 h-4 text-[#666666]" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-2 hover:bg-[#F9F9F9]">
                          <CheckCircle className="w-4 h-4 text-[#666666]" />
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-2 hover:bg-[#F9F9F9]">
                          <FileText className="w-4 h-4 text-[#666666]" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
