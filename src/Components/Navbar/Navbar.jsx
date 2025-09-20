import "./Navbar.css";
import logo from "../../assets/logo.svg";
import { useRef, useState } from "react";
import underline from "../../assets/nav_underline.svg";
import menu_open from "../../assets/menu_open.svg";
import menu_close from "../../assets/menu_close.svg";
import { Link } from "react-scroll";
const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const menuRef = useRef();

  const openMenu = () => {
    menuRef.current.style.right = "0";
  };

  const closeMenu = () => {
    menuRef.current.style.right = "-350px";
  };

  return (
    <div className="navbar">
      <img src={logo} />
      <img src={menu_open} onClick= {openMenu} className="nav-mob-open" />
      <ul ref={menuRef}  className="nav-menu">
        <img src={menu_close} alt="" onClick={closeMenu} className="nav-mob-close" />
        <li>
          <Link to="about" smooth={true} offset={-50} duration={500}>
            <p onClick={() => setMenu("home")}>Home</p>{" "}
            {menu === "home" ? <img src={underline} /> : <> </>}{" "}
          </Link>
        </li>
        <li>
          {" "}
          <Link to="about" smooth={true} offset={-50} duration={500}>
            <p onClick={() => setMenu("About Me")}>About Me </p>
            {menu === "About Me" ? <img src={underline} /> : <> </>}{" "}
          </Link>
        </li>
        <li>
          {" "}
          <Link to="services" smooth={true} offset={-50} duration={500}>
            <p onClick={() => setMenu("Services")}>Services </p>
            {menu === "Services" ? <img src={underline} /> : <> </>}
          </Link>
        </li>
        <li>
          {" "}
          <Link to="mywork" smooth={true} offset={-50} duration={500}>
            <p onClick={() => setMenu("Portfolio")}>Portfolio </p>
            {menu === "Portfolio" ? <img src={underline} /> : <> </>}
          </Link>
        </li>
        <li>
          {" "}
          <Link to="contact" smooth={true} offset={-50} duration={500}>
            <p onClick={() => setMenu("Contact")}>Contact </p>
            {menu === "Contact" ? <img src={underline} /> : <> </>}
          </Link>{" "}
        </li>
      </ul>
      <div className="nav-connect">
        {" "}
        <Link to="contact" smooth={true} offset={-50} duration={500}>
          Connect with Me{" "}
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
