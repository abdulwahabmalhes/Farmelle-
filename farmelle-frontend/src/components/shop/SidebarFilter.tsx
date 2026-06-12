'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp, Check } from 'lucide-react';

const categories = ['Makeup', 'Skincare', 'Fragrance', 'Body Care', 'Hair Care', 'Men'];
const priceRanges = ['Under AED 100', 'AED 100 - AED 250', 'AED 250 - AED 500', 'Over AED 500'];
const skinTypes = ['All Skin Types', 'Dry', 'Oily', 'Combination', 'Sensitive'];

export default function SidebarFilter() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    Category: true,
    Price: true,
    'Skin Type': true,
  });

  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const toggleFilter = (filter: string) => {
    setSelectedFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter)
        : [...prev, filter]
    );
  };

  const FilterSection = ({ title, options }: { title: string, options: string[] }) => {
    const isOpen = openSections[title];
    return (
      <div className="border-b border-farmelle-beige/50 py-4">
        <button 
          onClick={() => toggleSection(title)}
          className="flex justify-between items-center w-full text-left font-serif text-lg text-farmelle-taupe"
        >
          {title}
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        {isOpen && (
          <div className="mt-4 space-y-3">
            {options.map(option => {
              const isSelected = selectedFilters.includes(option);
              return (
                <label key={option} className="flex items-center space-x-3 cursor-pointer group">
                  <div className={`w-5 h-5 border flex items-center justify-center transition-colors ${isSelected ? 'bg-farmelle-taupe border-farmelle-taupe' : 'border-farmelle-beige group-hover:border-farmelle-taupe'}`}>
                    {isSelected && <Check size={14} className="text-white" />}
                  </div>
                  <span className="text-sm text-farmelle-taupe/80 group-hover:text-farmelle-taupe">{option}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full lg:w-64 flex-shrink-0">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-serif text-2xl text-farmelle-taupe">Filters</h3>
        {selectedFilters.length > 0 && (
          <button 
            onClick={() => setSelectedFilters([])}
            className="text-xs uppercase tracking-wider text-farmelle-taupe/60 hover:text-farmelle-pink transition-colors"
          >
            Clear All
          </button>
        )}
      </div>
      <div className="space-y-2">
        <FilterSection title="Category" options={categories} />
        <FilterSection title="Price" options={priceRanges} />
        <FilterSection title="Skin Type" options={skinTypes} />
      </div>
    </div>
  );
}
