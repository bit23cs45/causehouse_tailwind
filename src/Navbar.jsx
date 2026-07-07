import React from "react";

function Navbar() {
  return (
    <div>
      <div className="top bg-pink-50">
        <div className="navbar flex">
          <img
            src="navbar_logo.webp"
            alt="navbarlogo"
            className="h-9 w-auto max-h-11 md:h-11 m-4 ml-20"
          />
          <ul className="ul flex ml-30 justify-between-3 items-center gap-7 font-semibold ">
            <li>SERVICES</li>
            <li>ABOUT</li>
            <li>WHO WE SERVE</li>
            <li>CASE STUDIES</li>
            <li>RESOURCES</li>
          </ul>
          <div className="btn outline-2 ml-40 mt-6 mb-5 pt-2 pr-6 pb-2 pl-6 font-semibold bg-lime-300 rounded-full">
            <button>WORK WITH US</button>
          </div>
        </div>
        <hr className="hr border" />
      </div>
    </div>
  );
}

export default Navbar;
