// LanguageSelector.jsx
import React from "react";
import "/src/styles/RegulatoryCompliance.css";

const LanguageSelector = () => {
  return (
    <div className="language-selector">
      <select>
        <option value="en">English</option>
        {/* Add more languages if needed */}
      </select>
    </div>
  );
};
export default LanguageSelector;
