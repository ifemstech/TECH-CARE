import React from "react";
import DrPic from "./assets/Dr.image.png"
import TestLogo from './assets/TestLogo.svg'
import {
  Home,
  Users,
  Calendar,
  MessageSquare,
  CreditCard,
  Settings,
} from "lucide-react";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="nav-logo">
          <img src= {TestLogo} alt="TechCare Logo" />
        </div>

        <div className="nav-menu">
          <div className="nav-item">
            <Home size={18} />
            <span>Overview</span>
          </div>

          <div className="nav-item active">
            <Users size={18} />
            <span>Patients</span>
          </div>

          <div className="nav-item">
            <Calendar size={18} />
            <span>Schedule</span>
          </div>

          <div className="nav-item">
            <MessageSquare size={18} />
            <span>Message</span>
          </div>

          <div className="nav-item">
            <CreditCard size={18} />
            <span>Transactions</span>
          </div>
        </div>
      </div>

      <div className="nav-right">
        <div className="user-info">
          <img
            src= {DrPic}
            alt="User"
          />
          <div className="user-text">
            <span>Dr. Jose Simmons</span>
            <br />
            <span>General Practitioner</span>
          </div>
        </div>

        <Settings size={20} />
      </div>
    </nav>
  );
};

export default Navbar;
