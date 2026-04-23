import { Link } from "react-router";
import About from "./About";
import Contact from "./Contact";
import Projects from "./Projects";
import Resume from "./Resume";

const Home = () => {
  return (
    <>
      <section className="home section" id="home">
        <div className="container home_container">
          <div className="home_data">
            <h4 className="home_sub_title">Welcome To My World</h4>
            <h1 className="home_title">
              Hi, I'm <span className="name_tag">Ritik Rathour </span>
              <div className="typing_wrapper">
                <span className="m3">a</span>
                <div className="dynamic_text">
                  <span> Full Stack Developer </span>
                  <span> Coder </span>
                  <span> React Developer </span>
                  <span> MERN Stack Developer</span>
                </div>
              </div>
            </h1>
            <p className="home_description">
              I'm a MERN Stack web developer with expertise in React, Express,
              Node, MongoDB, JavaScript, TypeScript, Tailwind and etc. I
              specialize in creating websites and web applications that are both
              user-friendly and visually stunning.I am constantly honing my
              skills and expanding my knowledge of the industry, always eager to
              take on new challages and deliver quality solutions.{" "}
            </p>
            <div className="home_row">
              <div>
                <h2 className="title">Find with me</h2>
                <ul className="find_me_tab">
                  <li className="find_me_item">
                    <Link
                      to="https://github.com/ritikrathour"
                      className="find_me_link"
                    >
                      <i className="fab fa-github"></i>
                    </Link>
                  </li>
                  <li className="find_me_item">
                    <Link
                      to="https://www.instagram.com/webdev.ritik/"
                      className="find_me_link"
                    >
                      <i className="fab fa-instagram"></i>
                    </Link>
                  </li>
                  <li className="find_me_item">
                    <Link
                      to="https://www.linkedin.com/in/ritik-rathour-35b248259/"
                      className="find_me_link"
                    >
                      <i className="fab fa-linkedin"></i>
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h2 className="title">best skill on</h2>
                <ul className="skill_tab">
                  <li className="skill_item">
                    <i className="fab fa-react"></i>
                  </li>
                  <li className="skill_item">
                    <i className="fab fa-node"></i>
                  </li>
                  <li className="skill_item">
                    <i className="fab fa-js"></i>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="home_image">
            <img src="assets/images/ritik.png" alt="" />
          </div>
        </div>
      </section>
      <About />
      <Projects />
      <Resume />
      <Contact />
    </>
  );
};
export default Home;
