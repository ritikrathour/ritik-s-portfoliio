import { useState } from "react";
import { Link } from "react-router";

const Header = () => {
  const [state, setState] = useState("");
  return (
    <>
      <nav className="nav_bar container ">
        <div className="logo_img">
          <Link to="/">
            <img src="assets/images/ritik2.png" alt="logo Image" />
          </Link>
        </div>
        <div className={`inner_nav_menu ${state}`}>
          <div className="inner_top_menu">
            <div className="logo_img">
              <Link to="/">
                <img src="assets/images/ritik2.png" alt="logo Image" />
              </Link>
            </div>
            <p className="top_para">Always Eager To learn new skills</p>
            <div className="close_menu" onClick={() => setState("")}>
              <i className="fa fa-times"></i>
            </div>
          </div>
          <ul className="nav_list">
            <li className="nav_item" onClick={() => setState("")}>
              <Link to="/" className="nav_link active">
                Home
              </Link>
            </li>
            <li className="nav_item" onClick={() => setState("")}>
              <Link to="/about" className="nav_link">
                About Me
              </Link>
            </li>
            <li className="nav_item" onClick={() => setState("")}>
              <Link to="/projects" className="nav_link">
                Project
              </Link>
            </li>
            <li className="nav_item" onClick={() => setState("")}>
              <Link to="/resume" className="nav_link">
                Resume
              </Link>
            </li>
            <li className="nav_item" onClick={() => setState("")}>
              <Link to="/contact" className="nav_link">
                Contact
              </Link>
            </li>
            <Link to="/contact" className="desktop_btn btn">
              Hire Me
            </Link>
          </ul>
          <div className="find_me_container">
            <p className="find_me_title">Find with us</p>
            <ul className="find_list">
              <li className="find_item">
                <Link
                  to="https://github.com/ritikrathour"
                  className="find_link"
                >
                  <i className="fab fa-github"></i>
                </Link>
              </li>
              <li className="find_item">
                <Link
                  to="https://www.instagram.com/webdev.ritik/"
                  className="find_link"
                >
                  <i className="fab fa-instagram"></i>
                </Link>
              </li>
              <li className="find_item">
                <Link
                  to="https://www.linkedin.com/in/ritik-rathour-35b248259/"
                  target="_blank"
                  className="find_link"
                >
                  <i className="fab fa-linkedin"></i>
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="hambergur_menu" onClick={() => setState("active")}>
          <i className="fas fa-bars"></i>
        </div>
      </nav>
    </>
  );
};
export default Header;
