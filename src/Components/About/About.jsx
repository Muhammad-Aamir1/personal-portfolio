import "./About.css";
import profile_img from "../../assets/profile_img.svg";

const About = () => {
  return (
    <div className="about">
      <div className="about-title">
        <h1>About me</h1>
      </div>
      <div className="about-section">
        <div className="about-left">
          <img src={profile_img} alt="" />
        </div>
        <div className="about-right">
          <div className="about-para">
            <p>
              Hi, I’m a frontend engineer with a passion for building
              responsive, user-friendly web applications. I specialize in HTML,
              CSS, JavaScript, and frameworks like React, delivering clean,
              efficient code. I love turning creative ideas into seamless
              digital experiences and thrive on staying updated with the latest
              tech trends.
            </p>
            <p>
              When I’m not coding, you’ll find me in the pool swimming laps,
              playing football with friends, or unwinding by watching YouTube.
              Whether it’s staying active outdoors or catching up on videos,
              these hobbies help me stay balanced and energized.
            </p>
          </div>
          <div className="about-skills">
            <div className="about-skill" >
              <p>HTML & CSS</p> <hr style={{ width: "50%" }} />
            </div>
            <div className="about-skill">
              <p>JavaScript</p> <hr style={{ width: "60%" }} />
            </div>
            <div className="about-skill">
              <p>React JS</p> <hr style={{ width: "70%"}} />
            </div>
          </div>
        </div>
      </div>
      <div className="about-achievements">
        <div className="about-achievement">
          <h1>2+</h1>
          <p>YEARS OF EXPERIENCE</p>
        </div>
        <hr />
        <div className="about-achievement">
          <h1>10+</h1>
          <p>PROJECTS COMPLETED</p>
        </div>
      </div>
    </div>
  );
};

export default About;
