import React from "react";
import { FaGithub } from "react-icons/fa6";
import { SiGmail } from "react-icons/si";

function Footer() {
  return (
    <div>
      <hr />
      <footer className="footer footer-center py-10 rounded bg-[#F2F2F2] text-black dark:bg-[#282828] dark:text-white">
        <nav className="grid grid-flow-col gap-4">
          <a href="/about" className="link link-hover">
            About us
          </a>
          <a href="/contact" className="link link-hover">
            Contact
          </a>
          <a href="/" className="link link-hover">Jobs</a>
          <a href="/" className="link link-hover">Press kit</a>
        </nav>
        <nav>
          <div className="grid grid-flow-col gap-4">
            <a href="https://github.com/orgs/SatPi-crew/dashboard"
              target="_blank">
              <FaGithub className="fill-current h-6 w-6" />
            </a>
            <a href="mailto:satpicrew@gmail.com"
              target="_blank">
              <SiGmail className="fill-current h-6 w-6" />
            </a>
          </div>
        </nav>
        <aside>
          <p>Copyright © 2025 - All right reserved by @SatPi Crew...</p>
        </aside>
      </footer>
    </div>
  );
}

export default Footer;
