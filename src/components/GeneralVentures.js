// RegulatoryComplianceSection.jsx
import React, { useState } from "react";
import ContactForm from "./NexaPartners/ContactForm";
import Tabs from "./NexaPartners/SidebarMenu";
import SupportBox from "./NexaPartners/SupportBox";
import ComplianceContent from "./NexaPartners/ComplianceContent";
import ComplianceContent from "./NexaPartners/ComplianceContent";
import Elevate from "./NexaElevate/ElevateContent";
import Accelerate from "./NexaAccelerate/AcceleratorContent";
import "../styles/RegulatoryCompliance.css";

const RegulatoryComplianceSection = () => {
  const [activeTab, setActiveTab] = useState("Compliance");

  const renderContent = () => {
    switch (activeTab) {
      case "Nexa Partners":
        return <ComplianceContent />;
      case "Nexa Elevate":
        return <Elevate />;
      case "Nexa Accelerate":
        return <Accelerate />;
      default:
        return <ComplianceContent />;
    }
  };

  return (
    <div className="compliance-wrapper">
      <div className="compliance-container">
        <div className="sidebar-form">
          <Tabs onSelectTab={setActiveTab} activeTab={activeTab} />
          <ContactForm />
          <SupportBox />
        </div>
        {renderContent()}
      </div>
    </div>
  );
};

export default RegulatoryComplianceSection;
