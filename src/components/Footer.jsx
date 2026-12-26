import React from "react";
import { FaFacebookF, FaInstagram, FaPinterest, FaXTwitter, FaYoutube } from "react-icons/fa6";
import { Link } from "react-router-dom";


const links = [
  { label: "Privacy Policy", url: "/privacy-policy" },
  { label: "Terms & Conditions", url: "/terms" },
  { label: "Accessibility Statement", url: "/accessibility" },
];


const socialIcons = [
  { icon: <FaFacebookF />, url: "#" },
  { icon: <FaXTwitter />, url: "#" },
  { icon: <FaInstagram />, url: "#" },
  { icon: <FaPinterest />, url: "#" },
  { icon: <FaYoutube />, url: "#" },
];

const Footer = () => (
  <footer className="mt-16">
    {/* Gold divider */}
    <div className="h-px bg-gradient-to-r from-transparent via-[#785D32] to-transparent"></div>

    <div className="bg-[#050A30] py-8 px-4 md:px-12">
      {/* Top section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C4A44E] to-[#785D32] flex items-center justify-center">
            <span className="text-[#050A30] font-bold text-sm" style={{ fontFamily: "'Playfair Display', serif" }}>F</span>
          </div>
          <span
            className="text-xl font-bold bg-gradient-to-r from-[#C4A44E] to-[#E8D9C4] bg-clip-text text-transparent"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Foodie
          </span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {links.map(link => (
            <Link
              key={link.label}
              to={link.url}
              className="text-[#E8D9C4]/70 text-sm tracking-wide hover:text-[#C4A44E] transition-colors duration-300"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          {socialIcons.map((item, idx) => (
            <Link
              key={idx}
              to={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full border border-[#785D32]/40 flex items-center justify-center text-[#E8D9C4]/60 hover:bg-gradient-to-br hover:from-[#C4A44E] hover:to-[#785D32] hover:text-[#050A30] hover:border-transparent transition-all duration-300 text-sm"
              aria-label="Social link"
            >
              {item.icon}
            </Link>
          ))}
        </div>
      </div>
    </div>

    {/* Copyright */}
    <div className="bg-[#020618] py-3 text-center border-t border-[#785D32]/15">
      <span className="text-[#E8D9C4]/40 text-xs tracking-widest uppercase">
        © 2025 Foodie. All rights reserved.
      </span>
    </div>
  </footer>
);

export default Footer;
