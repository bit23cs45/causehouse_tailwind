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

      <div className="left bg-[#f7f0e7]">
        <span className="outline-2 inline-block mt-20 ml-20 pt-2 pr-6 pb-2 pl-6 font-semibold bg-lime-300 rounded-full">NONPROFIT MARKETING AGENCY</span>
        <h1 className="text-8xl font-semibold font-serif ml-20 mt-4">Build the house <br /> your <span className=" text-lime-300 [-webkit-text-stroke:3px_black]">mission</span><br />grows in.</h1>
        <p className="text-2xl ml-20 mt-2">
          Websites, fundraising systems, CRM, analytics, and campaign <br />
          infrastructure — designed to work as one for growing <br /> mission-driven
          teams.
        </p>
        <button className="outline-2 ml-20 mt-10 mb-5 pt-2 pr-6 pb-2 pl-6 font-semibold bg-lime-300 rounded-full">WORK WITH US</button>
        <button className="outline-2 ml-3 mt-10 mb-5 pt-2 pr-6 pb-2 pl-6 font-semibold bg-pink-50 rounded-full">EXPLORE SERVICES</button>
        {/* <img src="housemobile.webp" alt="house" className="" /> */}
        <hr className="hr border" />
      </div>
    </div>
  );
}

export default Navbar;
