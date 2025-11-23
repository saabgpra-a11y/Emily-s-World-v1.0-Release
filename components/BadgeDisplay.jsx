import React from 'react';
// Removed Achievement type import as it's not valid JavaScript.

// Removed interface BadgeDisplayProps as it's not valid JavaScript.
// Props are now implicitly typed.

const BadgeDisplay = ({ badge }) => {
  return (
    <div className="flex items-center space-x-3 p-4 bg-white rounded-lg shadow">
      <div className="flex-shrink-0">
        <svg className={badge.iconClass} fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={badge.iconPath} />
        </svg>
      </div>
      <div>
        <h4 className="text-lg font-semibold text-gray-900">{badge.name}</h4>
        <p className="text-sm text-gray-600">{badge.description}</p>
      </div>
    </div>
  );
};

export default BadgeDisplay;