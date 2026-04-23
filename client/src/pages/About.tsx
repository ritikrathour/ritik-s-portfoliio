const About = () => {
  return (
    <>
      <section className="section about" id="about">
        <div className="container about_container">
          <div className="about_img_box">
            <img src="assets/images/ritik2.png" alt="" />
          </div>
          <div className="about_data">
            <div className="section_title">
              <span className="sub_title">Know Me</span>
              <h2 className="title">About Me</h2>
            </div>
            <p className="about_description">
              Hey, I’m Ritik Rathour — a MERN Stack Developer passionate about
              solving problems and building scalable web applications. Based in
              Lucknow, I completed my graduation from Lucknow University and
              later developed a strong interest in technology, which led me to
              pursue full-stack web development. I specialize in the MERN stack
              (MongoDB, Express.js, React.js, Node.js) and have hands-on
              experience building real-world projects with a focus on clean
              architecture, performance, and maintainable code. Over time, I’ve
              worked on features like authentication systems, real-time
              applications, and production-ready APIs. I’m continuously
              improving my skills and aim to build impactful, user-focused
              products while following modern software engineering best
              practices.
            </p>
            <button className="btn about_btn">
              <a
                download
                href="https://drive.google.com/file/d/1pdSmkSKklUESkKOQ14iqxtcgqjsk4riM/view?usp=drive_link"
              >
                Resume <i className="fa-solid fa-file-arrow-down"></i>
              </a>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
export default About;
