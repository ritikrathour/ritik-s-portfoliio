import { useState } from "react";
import { Education } from "../component/Education";
import { Skills } from "../component/Skills";
type IQualification = "skills" | "education";
const Resume = () => {
  const [qualification, setQulification] = useState<IQualification>("skills");
  const [activeTab, setActiveTab] = useState<IQualification>("skills");
  const handleChangeTab = (tab: IQualification) => {
    setQulification(tab);
    setActiveTab(tab);
  };
  return (
    <>
      <section className="section resume" id="resume">
        <div className="section_title">
          <span className="sub_title">Self Taugth Developer</span>
          <h2 className="title">My Resume</h2>
        </div>
        <div className="container resume_container">
          <ul className="resume_content">
            <li
              onClick={() => handleChangeTab("skills")}
              className={`${activeTab === "skills" && "text-[#ff014f]!"} resume_item bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm active skill`}
            >
              professional Skill
            </li>
            <li
              onClick={() => handleChangeTab("education")}
              className={`${activeTab === "education" && "text-[#ff014f]!"}  resume_item bg-white/5 border border-white/10 rounded-xl backdrop-blur-sm edu`}
            >
              Education
            </li>
          </ul>
          {qualification === "skills" ? <Skills /> : <Education />}
        </div>
      </section>
    </>
  );
};
export default Resume;
