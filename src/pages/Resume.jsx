import resumePdf from './Nneifem.pdf'
import './style/Resume.css'

export default function Resume(){
    return(
        <>
        <h3 className="resume-title">Skills & Resume</h3>
        <p className="social-links">
            <a href="https://www.linkedin.com/in/nneif-akpunonu-2799a4266/" className="linkedin-link">Linkedin</a>
            <a href="https://github.com/Nneifem" className="github-link">Github</a>
        </p>
        <a href={resumePdf} download='resume-pdf' target='_blank' rel='noreferrer' className="resume-link">Download my resume</a>
        <p className=""></p>
        <section className="front-end">
            <h4>Front-end</h4>
            <ul className="front-list">
                <li>HTML</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>React</li>
                <li>Vite</li>
                <li>Bootstrap</li>
            </ul>
        </section>
        <section className="front-end">
            <h4>Back-end</h4>
            <ul className="front-list">
                <li>MySQL</li>
                <li>Node.js</li>
                <li>Express</li>
                <li>Java</li>
                <li>C#</li>
            </ul>
        </section>
        <section className="front-end">
            <h4>Design and Tools</h4>
            <ul className="front-list">
                <li>Figma</li>
                <li>Unity</li>
                <li>Replit</li>
                <li>Claude</li>
                <li>GitHub#</li>
            </ul>
        </section>
        </>
    )
};