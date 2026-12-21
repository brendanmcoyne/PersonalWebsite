import { styled, keyframes, css } from "styled-components";
import { createBrowserRouter, Link, Route, RouterProvider, Routes, useLocation } from "react-router-dom";

import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Research from "./components/Research";
import Reveal from "./components/Reveal";
import NeonSign from "./components/NeonSign";
import LanguageLogo from "./components/Logos";

const skills = [
    "React",
    "TypeScript",
    "JavaScript",
    "Python",
    "HTML",
    "CSS",
    "Java",
    "C#",
    "SQL",
];

type LinkColor = "gold" | "cyan" | "pink" | "green";

const linkColors = {
    gold: {
        lit: "#fff4bd",
        glow: "#ffc52e",
        off: "#514321",
        duration: 9,
        delay: -3
    },
    cyan: {
        lit: "#c9faff",
        glow: "#00dfff",
        off: "#24363b",
        duration: 13,
        delay: -5
    },
    pink: {
        lit: "#fff0f8",
        glow: "#ff279c",
        off: "#503044",
        duration: 17,
        delay: -8
    },
    green: {
        lit: "#d5ffe2",
        glow: "#20ff69",
        off: "#243c2b",
        duration: 19,
        delay: -6
    },
};

const Flicker = ($color: LinkColor) => keyframes`
    0%, 43%, 45%, 47%, 83%, 85%, 100% {
        color: ${linkColors[$color].lit};
        border-color: ${linkColors[$color].lit};

        text-shadow:
            0 0 4px ${linkColors[$color].glow}, 0 0 10px ${linkColors[$color].glow};

        box-shadow: 0 0 5px ${linkColors[$color].glow}, 0 0 14px ${linkColors[$color].glow},
            inset 0 0 5px ${linkColors[$color].glow};
    }

    42%, 44%, 46%, 82%, 84% {
        color: ${linkColors[$color].off};
        border-color: ${linkColors[$color].off};
        text-shadow: none;
        box-shadow: none;
    }
`;

const NeonLettering = ($color: LinkColor) => css`
    color: ${linkColors[$color].lit};
    font-family: "Chakra Petch", sans-serif;
    text-shadow: 0 0 4px ${linkColors[$color].glow}, 0 0 10px ${linkColors[$color].glow}80;
`;

const NeonBorder = ($color: LinkColor) => css`
    border: 2px solid ${linkColors[$color].lit};
    border-radius: 0.75rem;
    background: #080a0f;

    box-shadow:
        inset 0 0 5px ${linkColors[$color].glow}, inset 0 0 15px ${linkColors[$color].glow}80, inset 0 0 30px ${linkColors[$color].glow}30;
`;

const NeonDivider = css`
    border-top: 1px solid #00dfff50;

    &::before {
        position: absolute;
        top: -1px;
        left: 50%;
        content: "";
        width: 60%;
        height: 1px;

        transform: translateX(-50%);
        background: linear-gradient(90deg, transparent, #c9faff, transparent);
        box-shadow: 0 0 10px #00dfff80;
    }
`;

const Background = styled.div`
    position: relative;
    min-height: 100vh;
    background: transparent;
    isolation: isolate;
`;

const SiteContent = styled.div`
    position: relative;
    z-index: 1;
    min-height: 100vh;
`;

const HomePage = styled.main`
    position: relative;
    isolation: isolate;
    width: 100%;
    overflow: hidden;
    color: #f8fafc;
    background-color: #080a0f;

    background-size: 80px 40px;
    background-image:
            linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);
`;

const Hero = styled.section`
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;

    box-sizing: border-box;
    min-height: calc(100vh - 90px);
    padding: 4rem 1.5rem;

    @media (max-width: 600px) {
        padding: 2rem 1rem;
    }
`;

const HeroContent = styled.div`
    position: relative;
    z-index: 1;
    width: min(1120px, 100%);
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
`;

const MutedTitle = styled.h2`
    max-width: 850px;
    margin: 0;
    color: #c9faff;
    font-family: "Chakra Petch", sans-serif;
    font-size: clamp(1.5rem, 4vw, 2.5rem);
    font-weight: 500;

    line-height: 1.4;
    letter-spacing: 0.025em;

    text-shadow: 0 0 4px #00dfff80, 0 0 12px #00dfff30;
`;

const HeroDescription = styled.p`
    max-width: 720px;
    margin: 2rem 0 0;
    color: #a8b3c5;
    font-size: clamp(1rem, 2vw, 1.2rem);
    line-height: 1.8;
`;

const HeroButtons = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;

    width: 100%;
    gap: 1.5rem;
    margin-top: 2.5rem;

    @media (max-width: 500px) {
        flex-direction: column;
        gap: 1rem;
    }
`;

const QuickLinks = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;

    width: 100%;
    gap: 1.5rem;
    margin-top: 1.5rem;

    @media (max-width: 500px) {
        flex-direction: column;
        gap: 1rem;
    }
`;

const HeroDetails = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    animation: revealDetails 800ms ease-out 2.3s both;

    @keyframes revealDetails {
        from {
            opacity: 0;
            transform: translateY(15px);
        }

        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const AboutGrid = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(300px, 0.8fr);
    gap: 4rem;

    @media (max-width: 800px) {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
`;

const AboutText = styled.div`
    display: grid;
    gap: 1.25rem;
    color: #a8b3c5;
    font-size: 1rem;
    line-height: 1.8;
    text-align: left;

    p {   
      margin: 0;
    }
`;

const SectionHeader = styled.div`
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 2rem;
    margin-bottom: 2.5rem;

    @media (max-width: 700px) {
        align-items: flex-start;
        flex-direction: column;
    }
`;



const ProjectGrid = styled.div`
    display: grid;
    gap: 1.75rem;
`;

const ProjectPreview = styled.article`
    display: grid;
    grid-template-columns: 70px minmax(0, 1fr);
    gap: 1.5rem;
    padding: 2rem;
    border: 1px solid rgba(148, 163, 184, 0.15);
    border-radius: 1.2rem;
    background: rgba(15, 23, 42, 0.45);
    text-align: left;
    transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;

    &:hover {
        transform: translateX(6px);
        border-color: rgba(94, 234, 212, 0.4);
        background: rgba(15, 23, 42, 0.7);
    }

    @media (max-width: 600px) {  
        grid-template-columns: 1fr;
    }
`;

const ProjectNumber = styled.span`
    color: #64748b;
    font-family: monospace;
    font-size: 0.9rem;
    font-weight: 700;
`;

const ProjectDesc = styled.p`
    max-width: 800px;
    margin: 1.25rem 0 0;
    color: #a8b3c5;
    font-size: 1rem;
    line-height: 1.8;
`;

const TagList = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-top: 1.25rem;
`;

const Tag = styled.span`
    padding: 0.45rem 0.85rem;
    border: 1px solid #ffc52e80;
    border-radius: 0.35rem;
    color: #fff4bd;
    letter-spacing: 0.025em;
    text-shadow: 0 0 4px #ffc52e80;
    
    font-family: "Chakra Petch", sans-serif;
    font-size: 0.8rem;
    font-weight: 600;
`;

const SkillsHeader = styled.div`
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(280px, 0.65fr);
    gap: 3rem;

    @media (max-width: 750px) {
        grid-template-columns: 1fr;
    }
`;

const SkillsDescription = styled.p`
    margin: 0;
    color: #94a3b8;
    line-height: 1.75;
    text-align: left;
`;

const SkillList = styled.div`
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;

    gap: 2rem;
    margin-top: 3rem;

    & svg {
        width: 120px;
        height: 120px;
    }

    & span {
        font-size: 1rem;
    }

    & > div > div {
        width: 140px;
        gap: 1rem;
    }

    @media (max-width: 600px) {
        gap: 1.5rem;
        margin-top: 2rem;
    }
`;

const ContactBanner = styled.section`
    position: relative;
    isolation: isolate;

    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 3rem;
    ${NeonBorder("green")};
    width: min(1120px, calc(100% - 3rem));
    margin: 0 auto 5rem;

    padding: clamp(2rem, 6vw, 4rem);
    box-sizing: border-box;

    text-align: left;

    @media (max-width: 750px) {
        flex-direction: column;
        align-items: center;

        gap: 2rem;
        text-align: center;
    }
`;

const ContactText = styled.div`
    max-width: 720px;
`;

const ContactTitle = styled.h2`
    ${NeonLettering("green")};
    margin: 0;
    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 600;
    line-height: 1.15;
    letter-spacing: 0.015em;
`;

const ContactDesc = styled.p`
    margin: 1.25rem 0 0;
    color: #a8b3c5;
    font-size: 1rem;
    line-height: 1.8;
`;

const PageTransition = styled.div`
    animation: slidePageIn 350ms cubic-bezier(0.22, 1, 0.36, 1);

    @keyframes slidePageIn {
        from {
            opacity: 0;
            transform: translateX(35px);
        }

        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const Buttons = css<{ $color: LinkColor }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    width: 180px;
    min-height: 54px;
    padding: 0.8rem 1.2rem;
    box-sizing: border-box;

    border: 2px solid ${({ $color }) => linkColors[$color].lit};
    border-radius: 0.5rem;

    background: transparent;
    color: ${({ $color }) => linkColors[$color].lit};

    font-family: "Chakra Petch", sans-serif;
    font-size: 0.9rem;
    font-weight: 600;

    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    text-align: center;

    text-shadow:
        0 0 4px ${({ $color }) => linkColors[$color].glow},
        0 0 10px ${({ $color }) => linkColors[$color].glow};

    box-shadow:
        0 0 5px ${({ $color }) => linkColors[$color].glow},
        0 0 14px ${({ $color }) => linkColors[$color].glow},
        inset 0 0 5px ${({ $color }) => linkColors[$color].glow};

    animation:
        ${({ $color }) => Flicker($color)}
        ${({ $color }) => linkColors[$color].duration}s
        steps(1, end)
        infinite;

    animation-delay:
        ${({ $color }) => linkColors[$color].delay}s;

    &:hover,
    &:focus-visible {
        animation: none;

        background: ${({ $color }) => linkColors[$color].glow}15;

        box-shadow:
            0 0 8px ${({ $color }) => linkColors[$color].glow},
            0 0 22px ${({ $color }) => linkColors[$color].glow},
            inset 0 0 9px ${({ $color }) => linkColors[$color].glow};
    }

    &:focus-visible {
        outline: 2px solid ${({ $color }) => linkColors[$color].lit};
        outline-offset: 5px;
    }

    @media (max-width: 500px) {
        width: 100%;
        max-width: 260px;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const InternalLink = styled(Link)<{ $color: LinkColor }>`
    ${Buttons}
`;

const ExternalLink = styled.a<{ $color: LinkColor }>`
    ${Buttons}
`;

const ProjectTitle = styled.h3`
    ${NeonLettering("cyan")}

    margin: 0;

    font-size: clamp(1.4rem, 4vw, 2rem);
    font-weight: 600;
    letter-spacing: 0.025em;

    &::after {
        display: block;

        width: 75px;
        height: 2px;
        margin-top: 0.75rem;

        background: #c9faff;

        box-shadow:
                0 0 5px #00dfff,
                0 0 10px #00dfff;

        content: "";
    }
`;

const SectionLabel = styled.p`
    ${NeonLettering("gold")}

    margin: 0 0 1.25rem;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;

    display: flex;
    align-items: center;
    gap: 0.75rem;

    &::before {
        width: 25px;
        height: 2px;

        background: #fff4bd;
        box-shadow: 0 0 5px #ffc52e, 0 0 10px #ffc52e;

        content: "";
    }
`;

const SectionStarter = styled.section`
    position: relative;

    width: min(1120px, calc(100% - 3rem));
    margin: 0 auto;
    padding: 7rem 0;

    ${NeonDivider};

    @media (max-width: 700px) {
    padding: 4rem 0;
}
`;

const SectionTitle = styled.h2`
    ${NeonLettering("cyan")}

    margin: 0;

    font-size: clamp(2rem, 5vw, 3.5rem);
    font-weight: 600;

    line-height: 1.15;
    letter-spacing: 0.015em;

    &::after {
        display: block;

        width: 100px;
        height: 2px;
        margin-top: 1.25rem;

        border-radius: 2px;
        background: #c9faff;

        box-shadow: 0 0 5px #00dfff, 0 0 10px #00dfff;

        content: "";
    }
`;

const ViewAll = styled(Link)<{ $color: LinkColor }>`
    ${Buttons};

    width: 220px;
    flex-shrink: 0;
`;

function Home() {
    return (
        <HomePage>
            <Hero>
                <HeroContent>
                    <NeonSign />

                    <HeroDetails>

                        <MutedTitle>I build software that turns ideas into useful experiences.</MutedTitle>

                        <HeroDescription>
                            I’m a computer science student at Boston University
                            with experience in full-stack web development,
                            artificial intelligence, distributed systems,
                            and data-driven applications.
                        </HeroDescription>

                        <HeroButtons>
                            <InternalLink $color="cyan" to="/projects">My Projects</InternalLink>
                            <InternalLink $color="pink" to="/contact">Contact Me</InternalLink>
                        </HeroButtons>

                        <QuickLinks>
                            <ExternalLink
                                $color="gold" href="https://github.com/brendanmcoyne"
                                target="_blank" rel="noreferrer"
                            >
                                GitHub
                            </ExternalLink>

                            <ExternalLink
                                $color="pink" href="https://www.linkedin.com/in/brendanmcoyne/"
                                target="_blank" rel="noreferrer"
                            >
                                LinkedIn
                            </ExternalLink>

                            <ExternalLink $color="green" href="mailto:brendanmcoyne04@gmail.com">
                                Email
                            </ExternalLink>
                        </QuickLinks>
                    </HeroDetails>
                </HeroContent>
            </Hero>

            <SectionStarter>
                <Reveal direction="down">
                    <SectionLabel>About Me</SectionLabel>
                </Reveal>

                <AboutGrid>
                    <Reveal direction="right" delay={100}>
                        <SectionTitle>
                            Building thoughtful software through creativity and problem solving.
                        </SectionTitle>
                    </Reveal>

                    <Reveal direction="left" delay={200}>
                        <AboutText>
                            <p>
                                My work includes responsive React applications,
                                backend systems, data pipelines, authentication,
                                artificial intelligence, and distributed-systems
                                research.
                            </p>

                            <p>
                                I enjoy taking a complex problem, breaking it into
                                smaller pieces, and building a solution that is
                                reliable, approachable, and easy to use.
                            </p>
                        </AboutText>
                    </Reveal>
                </AboutGrid>
            </SectionStarter>

            <SectionStarter>
                <SectionHeader>
                    <div>
                        <SectionLabel>Featured Work</SectionLabel>
                        <SectionTitle>Projects I’ve worked on.</SectionTitle>
                    </div>

                    <ViewAll $color="pink" to="/projects">
                        View all projects
                    </ViewAll>
                </SectionHeader>

                <ProjectGrid>
                    <Reveal direction="right">
                        <ProjectPreview>
                            <ProjectNumber>01</ProjectNumber>

                            <div>
                                <ProjectTitle>Rolls Game Website</ProjectTitle>

                                <ProjectDesc>
                                    A full-stack collectible game with timed rewards,
                                    user progression, persistent data, trading, and
                                    email notifications.
                                </ProjectDesc>

                                <TagList>
                                    <Tag>React</Tag>
                                    <Tag>Full Stack</Tag>
                                    <Tag>Backend</Tag>
                                </TagList>
                            </div>
                        </ProjectPreview>
                    </Reveal>

                    <Reveal direction="left" delay={100}>
                        <ProjectPreview>
                            <ProjectNumber>02</ProjectNumber>

                            <div>
                                <ProjectTitle>Baseball League Website</ProjectTitle>

                                <ProjectDesc>
                                    A responsive league website featuring detailed
                                    player statistics, CSV data processing, and
                                    Google authentication.
                                </ProjectDesc>

                                <TagList>
                                    <Tag>React</Tag>
                                    <Tag>Google OAuth</Tag>
                                    <Tag>Data Processing</Tag>
                                </TagList>
                            </div>
                        </ProjectPreview>
                    </Reveal>

                    <Reveal direction="right" delay={200}>
                        <ProjectPreview>
                            <ProjectNumber>03</ProjectNumber>

                            <div>
                                <ProjectTitle>Distributed Systems Research</ProjectTitle>

                                <ProjectDesc>
                                    Research examining how large language models
                                    can recreate and reason about distributed-system
                                    protocols.
                                </ProjectDesc>

                                <TagList>
                                    <Tag>Python</Tag>
                                    <Tag>LLMs</Tag>
                                    <Tag>Distributed Systems</Tag>
                                </TagList>
                            </div>
                        </ProjectPreview>
                    </Reveal>
                </ProjectGrid>
            </SectionStarter>

            <SectionStarter>
                <SectionLabel>Technologies</SectionLabel>

                <SkillsHeader>
                    <SectionTitle>Tools I use to build.</SectionTitle>

                    <SkillsDescription>
                        I work across frontend development, backend logic,
                        data processing, and software research.
                    </SkillsDescription>
                </SkillsHeader>

                <SkillList>
                    {skills.map((skill, index) => (
                        <Reveal key={skill} direction="up" delay={index * 60} distance={15}>
                            <LanguageLogo language={skill} />
                        </Reveal>
                    ))}
                </SkillList>
            </SectionStarter>

            <ContactBanner>
                <ContactText>
                    <SectionLabel>Let’s Connect</SectionLabel>

                    <ContactTitle>Have a project or opportunity in mind?</ContactTitle>

                    <ContactDesc>
                        I’m always interested in discussing new ideas, development
                        opportunities, and collaborative projects.
                    </ContactDesc>
                </ContactText>

                <InternalLink $color="cyan" to="/contact">Send Me a Message</InternalLink>
            </ContactBanner>
        </HomePage>
    );
}

function Root() {
    const location = useLocation();

    return (
        <Background>

            <SiteContent>
                <Nav />

                <PageTransition key={location.pathname}>
                    <Routes location={location}>
                        <Route path="/" element={<Home />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/research" element={<Research />} />
                    </Routes>
                </PageTransition>
            </SiteContent>
        </Background>
    );
}

const router = createBrowserRouter([{path: "*", Component: Root}]);

export default function App() {
    return <RouterProvider router={router} />;
}