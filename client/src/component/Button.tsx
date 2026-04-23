import type React from "react";
import type { IButton } from "../utils/TSTypes";

const Button: React.FC<IButton> = ({ children, type }) => {
  return (
    <>
      {/* todo box shadow */}
      <button
        type={type}
        className="inline-block text-[#ff014f] leading-[1px] text-[16px] font-semibold py-[15px] px-[20px] rounded-[6px] shadow transition-all duration-300 ease-in hover:"
      >
        {children}
      </button>
    </>
  );
};
export default Button;
