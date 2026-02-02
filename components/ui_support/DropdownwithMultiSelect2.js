"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown, X } from "lucide-react";

export default function DropdownWithMultiSelect2({ options, placeholder, onSelect }) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [selectedItems, setSelectedItems] = useState([]);

  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter options based on search
  useEffect(() => {
    setFilteredOptions(
        options.filter(item =>
  item?.label?.toLowerCase().includes(search.toLowerCase()) &&
  !selectedItems.some(sel => sel.value === item.value)
)
    );
  }, [search , options , selectedItems]);

  const handleSelect = (item) => {
    const newSelected = [...selectedItems, item];
    setSelectedItems(newSelected);
    setSearch("");
    onSelect && onSelect(newSelected);
    setOpen(false);

  };

  const handleRemove = (item) => {
    const newSelected = selectedItems.filter((i) => i.value !== item.value);
    setSelectedItems(newSelected);
    onSelect && onSelect(newSelected);
    setOpen(false);
  };

  return (
    <div className="relative w-110" ref={dropdownRef}>
      {/* Dropdown button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full bg-gray-800 text-white p-3 rounded-lg flex flex-wrap items-center gap-1 focus:outline-none min-h-[48px]"
      >
        {selectedItems.length === 0 && <span className="text-gray-400">{placeholder}</span>}
        {selectedItems.map((item) => (
          <span
            key={item.value}
            className="bg-indigo-600 px-2 py-1 rounded flex items-center gap-1 text-white text-sm"
          >
            {item.label}
            <X
              size={12}
              className="cursor-pointer"
              onClick={(e) => {
                e.stopPropagation();
                handleRemove(item);
              }}
            />
          </span>
        ))}
        <ChevronDown size={20} className={`ml-auto transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {/* Dropdown menu */}
      {open && (
        <div className="absolute mt-1 w-full bg-gray-900 border border-gray-700 rounded-lg shadow-lg z-50">
          {/* Search bar */}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search..."
            className="w-full p-2 rounded-t-lg bg-gray-800 text-white placeholder-gray-400 focus:outline-none"
          />

          {/* Options list */}
          <div className="max-h-60 overflow-y-auto">
            {filteredOptions.length > 0 ? (
              filteredOptions.map((item) => (
                <div
                  key={item.value}
                  onClick={() => handleSelect(item)}
                  className="p-2 hover:bg-gray-700 cursor-pointer text-white"
                >
                  {item.label}
                </div>
              ))
            ) : (
              <div className="p-2 text-gray-400">No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
