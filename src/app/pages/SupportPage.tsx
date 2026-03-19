import { CheckCircle, XCircle, DollarSign } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

const supportCases = [
  { id: "SUP-2026-089", orderId: "ORD-2026-1847", customer: "Emma Thompson", issue: "Size Issue", status: "pending" },
  { id: "SUP-2026-088", orderId: "ORD-2026-1843", customer: "Isabella Davis", issue: "Quality Issue", status: "approved" },
  { id: "SUP-2026-087", orderId: "ORD-2026-1841", customer: "Ava Garcia", issue: "Late Delivery", status: "refunded" },
  { id: "SUP-2026-086", orderId: "ORD-2026-1838", customer: "Mia Anderson", issue: "Product Mismatch", status: "pending" },
  { id: "SUP-2026-085", orderId: "ORD-2026-1835", customer: "Charlotte Wilson", issue: "Size Issue", status: "rejected" },
  { id: "SUP-2026-084", orderId: "ORD-2026-1832", customer: "Amelia Thomas", issue: "Quality Issue", status: "approved" },
];

const statusConfig = {
  pending: { label: "Pending", color: "bg-orange-50 text-orange-700 border-orange-200" },
  approved: { label: "Approved", color: "bg-green-50 text-green-700 border-green-200" },
  rejected: { label: "Rejected", color: "bg-red-50 text-red-700 border-red-200" },
  refunded: { label: "Refunded", color: "bg-blue-50 text-blue-700 border-blue-200" },
};

const issueTypes = [
  "Size Issue",
  "Quality Issue",
  "Late Delivery",
  "Product Mismatch",
  "Damaged in Transit",
  "Wrong Item",
];

export function SupportPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="tracking-wide text-[#333333]">Support, Returns & Refunds</h1>
        <p className="text-sm text-[#999999] mt-1">Manage customer support cases and refund requests</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
          <p className="text-xs tracking-wider text-[#666666] uppercase">Open Cases</p>
          <p className="text-3xl text-[#333333] mt-2">12</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
          <p className="text-xs tracking-wider text-[#666666] uppercase">Pending Approval</p>
          <p className="text-3xl text-orange-600 mt-2">5</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
          <p className="text-xs tracking-wider text-[#666666] uppercase">Approved Today</p>
          <p className="text-3xl text-green-600 mt-2">8</p>
        </div>
        <div className="bg-white rounded-xl border border-[#E5E5E5] p-6">
          <p className="text-xs tracking-wider text-[#666666] uppercase">Total Refunded</p>
          <p className="text-3xl text-[#D4AF37] mt-2">$24.5k</p>
        </div>
      </div>

      {/* Support Cases Table */}
      <div className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F9F9F9] border-b border-[#E5E5E5]">
              <tr>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Case ID</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Order ID</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Customer</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Issue</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Status</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {supportCases.map((supportCase) => {
                const isPending = supportCase.status === "pending";
                const statusStyle = statusConfig[supportCase.status as keyof typeof statusConfig];
                
                return (
                  <tr key={supportCase.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#333333]">{supportCase.id}</td>
                    <td className="px-6 py-4 text-sm text-[#666666]">{supportCase.orderId}</td>
                    <td className="px-6 py-4 text-sm text-[#333333]">{supportCase.customer}</td>
                    <td className="px-6 py-4">
                      {isPending ? (
                        <Select defaultValue={supportCase.issue}>
                          <SelectTrigger className="w-[180px] h-8 text-sm border-[#E5E5E5]">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {issueTypes.map((issue) => (
                              <SelectItem key={issue} value={issue} className="text-sm">
                                {issue}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : (
                        <span className="text-sm text-[#666666]">{supportCase.issue}</span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Badge className={`${statusStyle.color} border`}>
                        {statusStyle.label}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      {isPending ? (
                        <div className="flex items-center justify-center gap-2">
                          <Button 
                            size="sm" 
                            className="h-8 bg-green-600 hover:bg-green-700 text-white"
                          >
                            <CheckCircle className="w-4 h-4 mr-1" />
                            Approve
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="h-8 border-red-200 text-red-600 hover:bg-red-50"
                          >
                            <XCircle className="w-4 h-4 mr-1" />
                            Reject
                          </Button>
                          <Button 
                            size="sm" 
                            className="h-8 bg-[#D4AF37] hover:bg-[#C19F2F] text-[#333333]"
                          >
                            <DollarSign className="w-4 h-4 mr-1" />
                            Refund
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <Button variant="ghost" size="sm" className="h-8 px-3 text-[#666666] hover:bg-[#F9F9F9]">
                            View Details
                          </Button>
                        </div>
                      )}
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
