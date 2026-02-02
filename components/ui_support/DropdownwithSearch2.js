"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";

export default function DropdownWithSearch2({ options, placeholder, onSelect }) {

  
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [filteredOptions, setFilteredOptions] = useState(options);
  const [selected, setSelected] = useState(null);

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
      options.filter((item) =>
        item?.label?.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, options]);

  const handleSelect = (item) => {
    setSelected(item);
    setOpen(false);
    setSearch("");
    onSelect && onSelect(item);
  };

  return (
    <div className="relative w-110" ref={dropdownRef}>
      {/* Dropdown button */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full bg-gray-800 text-white p-3 rounded-lg flex justify-between items-center focus:outline-none"
      >
        {selected ? selected.label : placeholder}
        <ChevronDown size={20} className={`transition-transform ${open ? "rotate-180" : ""}`} />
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
