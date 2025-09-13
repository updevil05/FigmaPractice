import Button from "../components/Button";
import Section from "../components/Section";

export default function Profilecontent() {
  return (
    <div className="profile-content">
      <h1 className="name">Laura Smith</h1>
      <p className="role">Frontend Developer</p>
      <a className="site" href="#">
        xxx website
      </a>
      <div className="actions">
        <Button variant="light">✉ Email</Button>
        <Button variant="primary">in LinkedIn</Button>
      </div>
      <Section title="About">
        I am a frontend developer with a particular interest in making things
        simple and automating daily tasks. I try to keep up with security and
        best practices, and am always looking for new things to learn.
      </Section>

      <Section title="Interests">
        Food expert. Music scholar. Reader. Internet fanatic. Bacon buff.
        Entrepreneur. Travel geek. Pop culture ninja. Coffee fanatic.
      </Section>
    </div>
  );
}
