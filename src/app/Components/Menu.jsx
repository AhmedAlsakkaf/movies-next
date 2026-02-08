import Link from "next/link";
import React from "react";

export const Menu = ({ title, address, Icon }) => {
  return (
    <Link
      href={address}
      className="flex items-center gap-2 px-3 py-2 text-white/80 hover:text-white transition-colors duration-200"
    >
      <Icon className="text-lg" />
      <span className="font-medium">{title}</span>
    </Link>
  );
};

export default Menu;
