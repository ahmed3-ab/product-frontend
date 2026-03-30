import React, { useState } from "react";
import {
  Plus,
  Search,
  ListFilter,
  Download,
  Pencil,
  ChevronRight,
} from "lucide-react";

const products = [
  { id: 1, name: "Laptop", category: "Tech", stock: 20, price: 900 },
  { id: 2, name: "Mouse", category: "Tech", stock: 120, price: 25 },
  { id: 3, name: "Keyboard", category: "Tech", stock: 45, price: 50 },
  { id: 4, name: "Desk Chair", category: "Furniture", stock: 15, price: 150 },
  { id: 5, name: "Office Desk", category: "Furniture", stock: 8, price: 300 },
  {
    id: 6,
    name: "Coffee Mug",
    category: "Office Supplies",
    stock: 60,
    price: 10,
  },
  { id: 7, name: "Printer", category: "Tech", stock: 10, price: 200 },
  { id: 8, name: "Notebook", category: "Office Supplies", stock: 75, price: 5 },
  { id: 9, name: "Backpack", category: "Accessories", stock: 22, price: 50 },
  { id: 10, name: "Earbuds", category: "Tech", stock: 95, price: 80 },
];

const ProductTable = ({ onAddClick }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-4 md:p-8 font-sans text-slate-600">
      <div className="max-w-6xl mx-auto bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
        {/* Header Toolbar - Responsive Stack */}
        <div className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 flex-1">
            <button
              onClick={onAddClick}
              className="flex items-center justify-center gap-2 bg-[#4F75FF] hover:bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition-colors text-sm whitespace-nowrap"
            >
              <Plus size={18} strokeWidth={3} />
              Add Product
            </button>

            <div className="relative flex-1 w-full md:max-w-md">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
              <input
                type="text"
                placeholder="Search product..."
                className="w-full pl-10 pr-4 py-2 bg-[#F8FAFC] border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors text-sm font-medium">
              <ListFilter size={18} className="text-slate-500" />
              Filter
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 border border-slate-200 rounded-md hover:bg-slate-50 transition-colors text-sm font-medium">
              <Download size={18} className="text-slate-500" />
              Export
              <span className="ml-1 border-l pl-2 text-slate-400 hidden sm:inline">
                ▼
              </span>
            </button>
          </div>
        </div>

        {/* Table Area - Horizontal Scroll enabled for small screens */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="text-slate-500 text-sm font-medium border-b border-slate-100">
                <th className="px-6 py-4 font-semibold w-16">ID</th>
                <th className="px-6 py-4 font-semibold">Product Name</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">Stock</th>
                <th className="px-6 py-4 font-semibold">Price</th>
                <th className="px-6 py-4 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((product, index) => (
                <tr
                  key={product.id}
                  className={`hover:bg-slate-50/50 transition-colors ${index % 2 === 1 ? "bg-[#FDFEFF]" : ""}`}
                >
                  <td className="px-6 py-4 text-sm font-medium text-slate-800">
                    {product.id}
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-800">
                    {product.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">
                    {product.stock}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-800 font-medium">
                    ${product.price}
                  </td>
                  <td className="px-6 py-4">
                    <button className="flex items-center gap-2 bg-[#4F75FF] hover:bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors">
                      <Pencil size={14} fill="currentColor" />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Pagination - Responsive Wrap */}
        <div className="p-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-100 bg-white">
          <span className="text-sm text-slate-500 order-2 sm:order-1">
            Showing 1 to 10 of 150 entries
          </span>

          <div className="flex items-center gap-1 order-1 sm:order-2 overflow-x-auto max-w-full pb-2 sm:pb-0">
            <button className="px-3 py-1.5 border border-slate-200 rounded-md text-sm text-slate-400 hover:bg-slate-50 whitespace-nowrap">
              Previous
            </button>
            <div className="flex gap-1">
              <button className="w-8 h-8 flex items-center justify-center bg-[#4F75FF] text-white rounded-md text-sm font-medium">
                1
              </button>
              <button className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 text-slate-600 rounded-md text-sm">
                2
              </button>
              <button className="hidden md:flex w-8 h-8 items-center justify-center hover:bg-slate-100 text-slate-600 rounded-md text-sm">
                3
              </button>
              <span className="px-1 text-slate-400">...</span>
              <button className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 text-slate-600 rounded-md text-sm">
                15
              </button>
            </div>
            <button className="flex items-center gap-1 px-3 py-1.5 border border-slate-200 rounded-md text-sm text-slate-700 hover:bg-slate-50 font-medium whitespace-nowrap">
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductTable;
