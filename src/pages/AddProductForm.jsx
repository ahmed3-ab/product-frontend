import React from "react";

// tailwind classes
const inputBaseClasses =
  "w-full px-4 py-2.5 bg-[#F8FAFC] border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm placeholder:text-slate-400";
const labelClasses = "block text-sm font-semibold text-slate-800 mb-2";

const AddProductForm = ({ onBackClick }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] p-8 font-sans text-slate-600">
      <div className="max-w-6xl mx-auto">
        {/* Page Header */}
        <h1 className="text-2xl font-bold text-[#111827] mb-8">Add Product</h1>

        {/* Form Container */}
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* --- Left Column --- */}

            {/* Product Name */}
            <div className="col-span-1 md:col-span-2">
              <label htmlFor="productName" className={labelClasses}>
                Product Name
              </label>
              <input
                type="text"
                id="productName"
                placeholder="Product Name"
                className={inputBaseClasses}
              />
            </div>

            {/* Category Select */}
            <div>
              <label htmlFor="category" className={labelClasses}>
                Category
              </label>
              <select id="category" className={inputBaseClasses}>
                <option value="" disabled selected>
                  Select category
                </option>
                <option value="tech">Tech</option>
                <option value="furniture">Furniture</option>
                <option value="office_supplies">Office Supplies</option>
              </select>
            </div>

            {/* Purchase Price Input */}
            <div>
              <label htmlFor="purchasePrice" className={labelClasses}>
                Purchase Price
              </label>
              {/* Grouped dollar sign input */}
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
                  $
                </span>
                <input
                  type="number"
                  id="purchasePrice"
                  placeholder=""
                  className={`${inputBaseClasses} pl-8`}
                />
              </div>
            </div>

            {/* Selling Price Input */}
            <div>
              <label htmlFor="sellingPriceLeft" className={labelClasses}>
                Selling Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
                  $
                </span>
                <input
                  type="number"
                  id="sellingPriceLeft"
                  placeholder=""
                  className={`${inputBaseClasses} pl-8`}
                />
              </div>
            </div>

            {/* Supplier Select */}
            <div>
              <label htmlFor="supplier" className={labelClasses}>
                Supplier
              </label>
              <select id="supplier" className={inputBaseClasses}>
                <option value="" disabled selected>
                  Select supplier
                </option>
                <option value="supplier_a">Supplier A</option>
                <option value="supplier_b">Supplier B</option>
              </select>
            </div>

            {/* --- Right Column --- */}

            {/* Selling Price Input */}
            <div className="md:mt-0">
              {" "}
              {/* Margin adjustment for grid alignment */}
              <label htmlFor="sellingPriceRight" className={labelClasses}>
                Selling Price
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
                  $
                </span>
                <input
                  type="number"
                  id="sellingPriceRight"
                  placeholder=""
                  className={`${inputBaseClasses} pl-8`}
                />
              </div>
            </div>

            {/* Stock Quantity Input */}
            <div>
              <label htmlFor="stockQuantity" className={labelClasses}>
                Stock Quantity
              </label>
              <input
                type="number"
                id="stockQuantity"
                placeholder=""
                className={inputBaseClasses}
              />
            </div>
          </form>

          {/* Form Actions */}
          <div className="flex justify-center mt-12 pt-8 border-t border-slate-100">
            <button
              type="submit"
              className="px-10 py-3 bg-[#4F75FF] hover:bg-blue-600 text-white rounded-md font-semibold transition-colors text-sm shadow-sm"
            >
              Save Product
            </button>

            <button
              type="button"
              onClick={onBackClick}
              className="px-6 py-3 text-slate-500 hover:text-slate-700 font-medium text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddProductForm;
