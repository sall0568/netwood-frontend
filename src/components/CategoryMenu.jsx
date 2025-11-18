import React from "react";

const CategoryMenu = ({ categories, onCategoryClick, isOpen }) => {
  if (!isOpen) return null;

  return (
    <div className="bg-gray-800 border-t border-gray-700 shadow-xl">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <h3 className="text-white font-semibold mb-4 text-lg">Genres</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => onCategoryClick(cat._id)}
              className="bg-gray-700 hover:bg-red-600 text-white px-4 py-2.5 rounded-lg text-sm capitalize transition transform hover:scale-105"
            >
              {cat._id}{" "}
              <span className="text-xs text-gray-300">({cat.count})</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryMenu;
