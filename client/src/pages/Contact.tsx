const Contact = () => {
  return (
    <>
      <section className="section contact" id="contact">
        <div className="section_title">
          <span className="sub_title">Contact</span>
          <h2 className="title">Contact With Me</h2>
        </div>
        <div className="contact_container container flex justify-center items-center bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm">
          <div className="contact_content py-2! px-0!">
            <div className="img_box">
              <img src="assets/images/contact1.png" alt="contact" />
            </div>
            <div className="details">
              <h3 className="name">Ritik Rathour</h3>
              <p className="ocupation">Front End Developer</p>
              <p className="descrioption">
                I am available for freelace work. Contact with me via and call
                in to my account
              </p>
              <div className="sub_details">
                <p className="phone">
                  Phone:<a href="tail:9140334136">+91 9140334136</a>
                </p>
                <p className="email">
                  Email:{" "}
                  <a href="mailto:ritikrathour73@gmail.com">
                    ritikrathour73@gmail.com
                  </a>
                </p>
              </div>
              <div className="find_me_container">
                <p className="find_me_title">Find with us</p>
                <ul className="find_list">
                  <li className="find_me_item">
                    <a
                      href="https://github.com/ritikrathour"
                      className="find_me_link"
                    >
                      <i className="fab fa-github"></i>
                    </a>
                  </li>
                  <li className="find_me_item">
                    <a
                      href="https://www.instagram.com/webdev.ritik/"
                      className="find_me_link"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                  </li>
                  <li className="find_me_item">
                    <a
                      href="https://www.linkedin.com/in/ritik-rathour-35b248259/"
                      className="find_me_link"
                    >
                      <i className="fab fa-linkedin"></i>
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="contact_content pt-2! px-0!">
            <form action="" className="contact_form" onSubmit={() => {}}>
              <div className="input_item">
                <label htmlFor="first_name">first name</label>
                <input
                  required
                  autoComplete="off"
                  type="text"
                  id="first_name"
                />
              </div>
              <div className="input_item">
                <label htmlFor="last_name">last name</label>
                <input required autoComplete="off" type="text" id="last_name" />
              </div>
              <div className="input_item">
                <label htmlFor="phone">Phone Number</label>
                <input required autoComplete="off" type="text" id="phone" />
              </div>
              <div className="input_item">
                <label htmlFor="email">Email</label>
                <input required autoComplete="off" type="email" id="email" />
              </div>
              <div className="textarea">
                <label htmlFor="massgae">Your massage</label>
                <textarea required id="massgae"></textarea>
              </div>
              <button type="submit" className="btn">
                Send massgae <i className="fas fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
};
export default Contact;
