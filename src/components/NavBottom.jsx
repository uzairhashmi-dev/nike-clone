import React from "react";

const NavBottom = () => {
  return (
    <div className="flex items-center justify-center w-full h-10 md:h-12 bg-gray-100 px-3 md:px-4 shadow-md">
      <div className="text-xs md:text-sm text-center py-2">
        Extra 25% Off at Checkout. Select Styles Only.{" "}
        <span className="underline font-medium cursor-pointer hover:text-gray-700">
          Shop!
        </span>
      </div>
    </div>
  );
};

export default NavBottom;
