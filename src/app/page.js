import Header from "./components/Header";
import HomeSection from "./components/HomeSection";
import AboutSection from "./components/AboutSection";
import SkillSection from "./components/SkillSection";
import ExperienceSection from "./components/ExperienceSection";
import ContactSection from "./components/ContactSection";

export default function Page() {
  return (
    <>
      <Header />

      <div style={{ paddingTop: "100px" }}>
        <HomeSection />
        <AboutSection />
        <SkillSection />
        <ExperienceSection />
        <ContactSection />
      </div>
    </>
  );
}
