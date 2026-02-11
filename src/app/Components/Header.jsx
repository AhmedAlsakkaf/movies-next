import React from "react";
import Menu from "./Menu";
import { AiFillHome } from "react-icons/ai";
import { BsFillInfoCircleFill } from "react-icons/bs";
import Image from "next/image";

export const Header = () => {
  return (
    <header className="bg-black border-b border-gray-800 shadow-lg">
      <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
        {/* Logo section */}
        <div className="flex items-center space-x-4">
          {/* <Image
            src="/logo.png"
            alt="Movies Next Logo"
            width={50}
            height={50}
            className="brightness-110"
          /> */}
          <div className="hidden md:block">
            <h1 className="text-xl font-bold text-white">Movies Next</h1>
          </div>
        </div>

        {/* Navigation menu */}
        <nav className="flex items-center space-x-6">
          <Menu title="Home" address="/" Icon={AiFillHome} />
          <Menu title="About" address="/about" Icon={BsFillInfoCircleFill} />
        </nav>
      </div>
    </header>
  );
};

export default Header;
