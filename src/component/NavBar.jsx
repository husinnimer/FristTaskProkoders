import React from "react";
function NavBar() {
  const navLinks = ["Home", "Service", "ContactUs"];

  return (
    <div className="w-[100%]  flex justify-between text-sky-700 transition-colors font-bold">
      {navLinks.map((el, ind) => {
        return (
          <a href="#" key={ind} className="hover:text-sky-950">
            {el}
          </a>
        );
      })}
    </div>
  );
}

export default NavBar;
