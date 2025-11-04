import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-white text-xl font-semibold mb-3">YourBrand</h2>
          <p className="text-sm leading-relaxed">
            Making web development simpler and more elegant using React and Tailwind CSS.
          </p>
        </div>

        {/* Links Section */}
        <div>
          <h3 className="text-white text-lg font-medium mb-3">Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Home</a></li>
            <li><a href="#" className="hover:text-white transition">About</a></li>
            <li><a href="#" className="hover:text-white transition">Services</a></li>
            <li><a href="#" className="hover:text-white transition">Contact</a></li>
          </ul>
        </div>

        {/* Resources Section */}
        <div>
          <h3 className="text-white text-lg font-medium mb-3">Resources</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-white transition">Docs</a></li>
            <li><a href="#" className="hover:text-white transition">Tutorials</a></li>
            <li><a href="#" className="hover:text-white transition">Blog</a></li>
            <li><a href="#" className="hover:text-white transition">Support</a></li>
          </ul>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="text-white text-lg font-medium mb-3">Follow Us</h3>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-white text-xl"><FaFacebook /></a>
            <a href="#" className="hover:text-white text-xl"><FaTwitter /></a>
            <a href="#" className="hover:text-white text-xl"><FaInstagram /></a>
            <a href="#" className="hover:text-white text-xl"><FaGithub /></a>
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        © {new Date().getFullYear()} YourBrand. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
