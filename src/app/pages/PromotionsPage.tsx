import { Plus, Tag, Gift, Image } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const campaignsData = [
  { id: 1, name: "Spring Collection 2026", type: "Coupon", status: "active", expiry: "Apr 30, 2026", discount: "15% OFF" },
  { id: 2, name: "Mother's Day Special", type: "Offer", status: "scheduled", expiry: "May 11, 2026", discount: "Buy 1 Get 1" },
  { id: 3, name: "VIP Early Access", type: "Coupon", status: "active", expiry: "Dec 31, 2026", discount: "20% OFF" },
  { id: 4, name: "Summer Banner", type: "Banner", status: "draft", expiry: "Jun 21, 2026", discount: "N/A" },
  { id: 5, name: "Holiday Season Sale", type: "Offer", status: "scheduled", expiry: "Dec 25, 2026", discount: "30% OFF" },
];

const statusConfig = {
  active: "bg-green-50 text-green-700 border-green-200",
  scheduled: "bg-blue-50 text-blue-700 border-blue-200",
  draft: "bg-gray-50 text-gray-700 border-gray-200",
  expired: "bg-red-50 text-red-700 border-red-200",
};

export function PromotionsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="tracking-wide text-[#333333]">Promotions & Merchandising</h1>
        <p className="text-sm text-[#999999] mt-1">Create and manage promotional campaigns</p>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-3 gap-6">
        <button className="bg-white rounded-xl border-2 border-[#E5E5E5] p-6 hover:border-[#D4AF37] transition-all group text-left">
          <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
            <Tag className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <h3 className="mt-4 text-[#333333]">Create Coupon</h3>
          <p className="text-sm text-[#666666] mt-1">Generate discount codes for customers</p>
        </button>

        <button className="bg-white rounded-xl border-2 border-[#E5E5E5] p-6 hover:border-[#D4AF37] transition-all group text-left">
          <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
            <Gift className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <h3 className="mt-4 text-[#333333]">Create Offer</h3>
          <p className="text-sm text-[#666666] mt-1">Set up promotional offers and bundles</p>
        </button>

        <button className="bg-white rounded-xl border-2 border-[#E5E5E5] p-6 hover:border-[#D4AF37] transition-all group text-left">
          <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#D4AF37]/20 transition-colors">
            <Image className="w-6 h-6 text-[#D4AF37]" />
          </div>
          <h3 className="mt-4 text-[#333333]">Manage Banners</h3>
          <p className="text-sm text-[#666666] mt-1">Upload and schedule homepage banners</p>
        </button>
      </div>

      {/* Active Campaigns */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#333333]">Active Campaigns</h2>
          <Button variant="outline" size="sm" className="border-[#E5E5E5]">
            <Plus className="w-4 h-4 mr-2" />
            New Campaign
          </Button>
        </div>

        <div className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#F9F9F9] border-b border-[#E5E5E5]">
                <tr>
                  <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Name</th>
                  <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Type</th>
                  <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Discount</th>
                  <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Status</th>
                  <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Expiry</th>
                  <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5E5]">
                {campaignsData.map((campaign) => (
                  <tr key={campaign.id} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#333333]">{campaign.name}</td>
                    <td className="px-6 py-4 text-center">
                      <Badge variant="outline" className="border-[#E5E5E5]">
                        {campaign.type}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-[#D4AF37]">
                      {campaign.discount}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <Badge className={`${statusConfig[campaign.status as keyof typeof statusConfig]} border capitalize`}>
                        {campaign.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-sm text-[#666666]">{campaign.expiry}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="ghost" size="sm" className="h-8 px-3 text-[#666666] hover:text-[#D4AF37] hover:bg-[#F9F9F9]">
                          Edit
                        </Button>
                        <Button variant="ghost" size="sm" className="h-8 px-3 text-[#666666] hover:text-red-600 hover:bg-[#F9F9F9]">
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
