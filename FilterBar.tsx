import type { Category, FilterType } from "../types";

interface FilterBarProps {
  category: Category | "All";
  setCategory: (category: Category | "All") => void;

  filterType: FilterType;
  setFilterType: (filter: FilterType) => void;
}

export default function FilterBar({
  category,
  setCategory,
  filterType,
  setFilterType,
}: FilterBarProps) {
  return (
  <div className="filter-bar">

    <div className="filter-group">
      <label>Category:</label>

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value as Category | "All")
        }
      >
        <option value="All">All</option>
        <option value="Food">Food</option>
        <option value="Transport">Transport</option>
        <option value="Shopping">Shopping</option>
        <option value="Health">Health</option>
        <option value="Education">Education</option>
        <option value="Other">Other</option>
      </select>
    </div>


    <div className="filter-group">
      <label>Time Period:</label>

      <select
        value={filterType}
        onChange={(e) =>
          setFilterType(e.target.value as FilterType)
        }
      >
        <option value="all">All</option>
        <option value="today">Today</option>
        <option value="week">This Week</option>
        <option value="month">This Month</option>
      </select>
    </div>

  </div>
);
  
}