import { AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";

const inventoryData = [
  { sku: "ZV-RNG-001", name: "Diamond Solitaire Ring", stock: 5, reserved: 2, damaged: 0, reorder: 3, location: "Vault A-12" },
  { sku: "ZV-NCK-045", name: "Pearl Necklace 18k", stock: 12, reserved: 3, damaged: 0, reorder: 5, location: "Display B-3" },
  { sku: "ZV-EAR-089", name: "Emerald Drop Earrings", stock: 2, reserved: 1, damaged: 0, reorder: 5, location: "Vault A-8" },
  { sku: "ZV-BRC-023", name: "Gold Tennis Bracelet", stock: 8, reserved: 2, damaged: 1, reorder: 4, location: "Display C-1" },
  { sku: "ZV-RNG-112", name: "Sapphire Engagement Ring", stock: 1, reserved: 0, damaged: 0, reorder: 3, location: "Vault A-15" },
  { sku: "ZV-BNG-067", name: "Ruby Bangle Set", stock: 6, reserved: 1, damaged: 0, reorder: 3, location: "Display B-7" },
  { sku: "ZV-PDT-201", name: "Rose Gold Pendant", stock: 15, reserved: 4, damaged: 0, reorder: 6, location: "Display A-2" },
  { sku: "ZV-CHN-155", name: "Platinum Chain 24\"", stock: 3, reserved: 1, damaged: 0, reorder: 5, location: "Vault C-4" },
];

export function InventoryPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="tracking-wide text-[#333333]">Inventory Management</h1>
          <p className="text-sm text-[#999999] mt-1">Monitor and manage stock levels</p>
        </div>
        <Button className="bg-[#D4AF37] text-[#333333] hover:bg-[#C19F2F]">
          Update Stock
        </Button>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-[#E5E5E5] overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-[#F9F9F9] border-b border-[#E5E5E5]">
              <tr>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">SKU</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Product Name</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Stock in Hand</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Reserved</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Damaged</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Reorder Level</th>
                <th className="text-left px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Location</th>
                <th className="text-center px-6 py-4 text-xs tracking-wider text-[#666666] uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E5E5]">
              {inventoryData.map((item) => {
                const isLowStock = item.stock <= item.reorder;
                return (
                  <tr key={item.sku} className="hover:bg-[#FAFAFA] transition-colors">
                    <td className="px-6 py-4 text-sm text-[#666666]">{item.sku}</td>
                    <td className="px-6 py-4 text-sm text-[#333333]">{item.name}</td>
                    <td className="px-6 py-4 text-sm text-center text-[#333333]">{item.stock}</td>
                    <td className="px-6 py-4 text-sm text-center text-[#666666]">{item.reserved}</td>
                    <td className="px-6 py-4 text-sm text-center text-[#666666]">
                      {item.damaged > 0 ? (
                        <span className="text-red-600">{item.damaged}</span>
                      ) : (
                        item.damaged
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm text-center text-[#666666]">{item.reorder}</td>
                    <td className="px-6 py-4 text-sm text-[#666666]">{item.location}</td>
                    <td className="px-6 py-4 text-center">
                      {isLowStock ? (
                        <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20">
                          <AlertCircle className="w-3 h-3 mr-1" />
                          Low Stock
                        </Badge>
                      ) : (
                        <Badge className="bg-green-50 text-green-700 border border-green-200 hover:bg-green-100">
                          In Stock
                        </Badge>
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
