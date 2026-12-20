import styled, { keyframes } from "styled-components";
import PixelAnimation from "./PixelAnimation";
import Reveal from "./Reveal";
import LanguageLogo from "./Logos";
import { Sign, NeonText } from "./NeonStyles"

type Project = {
    title: string;
    description: string;
    languages: string[];
    technologies: string[];
    highlights: string[];
    githubUrl?: string;
    liveUrl: string;
    featured?: boolean;
    animation: "rolls" | "baseball" | "football" | "data";
};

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
            0 0 4px ${linkColors[$color].glow},
            0 0 10px ${linkColors[$color].glow};

        box-shadow:
            0 0 5px ${linkColors[$color].glow},
            0 0 14px ${linkColors[$color].glow},
            inset 0 0 5px ${linkColors[$color].glow};
    }

    42%, 44%, 46%, 82%, 84% {
        color: ${linkColors[$color].off};
        border-color: ${linkColors[$color].off};
        text-shadow: none;
        box-shadow: none;
    }
`;

const Page = styled.main`
    position: relative;
    min-height: 100vh;
    overflow: hidden;
    color: #f8fafc;
`;

const BackgroundGlow = styled.div`
    position: absolute;
    top: 12rem;
    right: -12rem;
    width: 30rem;
    height: 30rem;
    border-radius: 50%;
    background: rgba(94, 234, 212, 0.08);
    filter: blur(100px);
    pointer-events: none;
`;

const Content = styled.div`
    position: relative;
    z-index: 1;
    width: min(1180px, calc(100% - 2rem));
    margin: 0 auto;
    padding: 8rem 0 6rem;

    @media (max-width: 700px) {
        padding: 6rem 0 4rem;
    }
`;

const Header = styled.header`
    max-width: 850px;
    margin: 0 auto 4rem;
    text-align: center;
`;

const Introduction = styled.p`
    max-width: 720px;
    margin: 1.75rem auto 0;
    color: #a8b3c5;
    font-size: clamp(1rem, 2vw, 1.15rem);
    line-height: 1.8;
`;

const ProjectGrid = styled.section`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

const ProjectCard = styled.article<{ $featured?: boolean }>`
    position: relative;
    isolation: isolate;
    display: flex;
    min-height: ${({ $featured }) => ($featured ? "540px" : "500px")};
    flex-direction: column;
    padding: clamp(1.5rem, 4vw, 2.25rem);
    overflow: hidden;
    border: 1px solid
    ${({ $featured }) =>
    $featured ? "rgba(94, 234, 212, 0.4)" : "rgba(148, 163, 184, 0.17)"};
    transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;

    border: 1px solid ${({ $featured }) =>
            $featured ? "#20ff6980" : "#00dfff45"};

    border-radius: 0.75rem;

    background: linear-gradient(145deg, rgba(0, 223, 255, 0.025), rgba(8, 10, 15, 0.95));

    box-shadow: ${({ $featured }) =>
            $featured ? `0 0 12px #20ff6920, inset 0 0 12px #20ff6908`
                    : `0 0 12px #00dfff15, inset 0 0 12px #00dfff08`};
    
    ${({ $featured }) => $featured && `
    grid-column: span 2; min-height: 470px;`}

    &::after {
        position: absolute;
        top: -6rem;
        right: -7rem;
        width: 16rem;
        height: 16rem;
        border-radius: 50%;
        background: rgba(94, 234, 212, 0.07);
        content: "";
        filter: blur(20px);
        pointer-events: none;
    }

    @media (max-width: 850px) {
        min-height: auto;

        ${({ $featured }) =>
        $featured && `grid-column: auto;`
        }
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;

        &:hover {
            transform: none;
        }
    }
`;

const CardTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin-bottom: 3rem;
`;

const ProjectNumber = styled.span`
    color: #fff4bd;
    font-family: "Chakra Petch", sans-serif;
    font-size: 1.5rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-shadow: 0 0 4px #ffc52e, 0 0 10px #ffc52e;

    &::before {
        content: "#";
        margin-right: 0.2rem;
    }
`;

const FeaturedLabel = styled.span`
    padding: 0.45rem 0.8rem;

    border: 1px solid #d5ffe2;
    border-radius: 0.35rem;

    background: transparent;

    color: #d5ffe2;

    font-family: "Chakra Petch", sans-serif;
    font-size: 0.75rem;
    font-weight: 600;

    letter-spacing: 0.08em;
    text-transform: uppercase;

    text-shadow:
            0 0 4px #20ff69,
            0 0 10px #20ff69;

    box-shadow:
            0 0 5px #20ff69,
            0 0 14px #20ff69,
            inset 0 0 5px #20ff69;

    animation:
            ${Flicker("green")}
            13s steps(1, end) infinite;

    animation-delay: -3s;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const ProjectTitle = styled.h2`
    position: relative;
    z-index: 1;
    max-width: 700px;
    margin: 0;

    font-family: "Chakra Petch", sans-serif;
    font-size: clamp(1.7rem, 4vw, 2.75rem);
    font-weight: 600;

    line-height: 1.2;
    letter-spacing: 0.025em;
    color: #c9faff;

    text-shadow: 0 0 4px #00dfff, 0 0 10px #00dfff80;

    &::after {
        display: block;

        width: 100px;
        height: 2px;
        margin-top: 1rem;

        background: #c9faff;
        border-radius: 2px;

        box-shadow: 0 0 5px #00dfff, 0 0 10px #00dfff;
        content: "";
    }
`;

const ProjectDescription = styled.p`
    position: relative;
    z-index: 1;
    max-width: 720px;
    margin: 1.25rem 0 0;
    color: #a8b3c5;
    font-size: 1rem;
    line-height: 1.75;
`;

const TechnologyList = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-top: 1.5rem;
`;

const Technology = styled.span`
    padding: 0.4rem 0.75rem;
    border: 1px solid #ffc52e80;
    border-radius: 0.25rem;
    background: transparent;
    color: #fff4bd;
    
    font-family: "Chakra Petch", sans-serif;
    font-size: 0.78rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-shadow: 0 0 4px #ffc52e80;
    box-shadow: 0 0 5px #ffc52e20, inset 0 0 4px #ffc52e15;
`;

const Highlights = styled.ul`
    position: relative;
    z-index: 1;
    display: grid;
    gap: 0.65rem;
    margin: 1.8rem 0 2rem;
    padding: 0;
    list-style: none;
`;

const Highlight = styled.li`
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    color: #cbd5e1;
    font-size: 0.92rem;
    line-height: 1.55;

    &::before {
        flex: 0 0 auto;
        margin-top: 0.55rem;
        width: 0.35rem;
        height: 0.35rem;
        border-radius: 50%;
        background: #5eead4;
        box-shadow: 0 0 14px rgba(94, 234, 212, 0.7);
        content: "";
    }
`;

const CardFooter = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    margin-top: auto;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(148, 163, 184, 0.12);
`;

const ProjectLink = styled.a<{ $color: LinkColor }>`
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

const GitHubSection = styled.section`
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 2rem;
    margin-top: 2rem;
    padding: clamp(1.75rem, 5vw, 3rem);

    border: 1px solid #20ff6980;
    border-radius: 0.75rem;

    background: rgba(8, 10, 15, 0.95);
    box-shadow: 0 0 15px #20ff6915, inset 0 0 15px #20ff6908;

    @media (max-width: 700px) {
        align-items: center;
        flex-direction: column;
        text-align: center;
    }
`;

const GitHubTitle = styled.h2`
    font-family: "Chakra Petch", sans-serif;
    font-size: clamp(1.6rem, 4vw, 2.5rem);
    font-weight: 600;
    color: #d5ffe2;
    margin: 0;

    text-shadow: 0 0 4px #20ff69, 0 0 10px #20ff6980;
`;

const GitHubDescription = styled.p`
    margin: 0.75rem 0 0;
    color: #94a3b8;
    line-height: 1.7;
`;

const LanguageList = styled.div`
    position: relative;
    z-index: 1;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1.25rem;
    margin-top: 2rem;
    margin-bottom: 0.5rem;

    @media (max-width: 500px) {
        justify-content: center;
        gap: 1rem;
    }
`;

const projects: Project[] = [
    {
        title: "College Fantasy Football Website",
        animation: "football",
        description:
            "A full-stack fantasy college football website that has custom leagues, multiplayer drafting, and statistics",
        languages: [
            "Typescript",
            "SQL",
            "Javascript",
            "Python",
        ],
        technologies: [
            "REST API",
            "Supabase",
            "PostgreSQL",
            "React Router",
        ],
        highlights: [
            "Implemented a fully functioning fantasy football drafting system",
            "Implemented draft turn management and unit selections",
            "Built league management and free agency systems",
            "Developed a FastAPI backend for football statistics",
            "Scrap statistics live off of ESPN for real-time use",
            "Integrated Supabase authentication and SQL data storage",
        ],
        githubUrl: "https://github.com/brendanmcoyne/FantasyCollegeFootball",
        liveUrl: "https://fantasy-college-football.vercel.app/",
        featured: true,
    },
    {
        title: "Rolls Game Website",
        animation: "rolls",
        description:
            "A full-stack collectible game where users earn images, track their progress, and trade collectibles with other players.",
        languages: [
            "TypeScript",
            "JavaScript",
            "React",
            "SQL",
        ],
        technologies: [
            "Node.js",
            "Google OAuth",
            "Database",
            "Email API",

        ],
        highlights: [
            "Created timed reward and user progression systems",
            "Built reusable React components for a responsive interface",
            "Added persistent user and collection data",
            "Implemented automatic trade notification emails",
        ],
        githubUrl: "https://github.com/brendanmcoyne/Rolls",
        liveUrl: "#",
    },
    {
        title: "Professional Baseball League Website",
        animation: "baseball",
        description:
            "A responsive full-stack website for a community baseball league, featuring player statistics, authentication, and season data.",
        languages: [
            "Typescript",
            "JavaScript",
            "Python",
            "React",
        ],
        technologies: [
            "Google OAuth",
            "CSV",
            "REST API",
            "React Router",
        ],
        highlights: [
            "Displayed detailed player and team statistics",
            "Designed a CSV-based data processing pipeline",
            "Added Google OAuth login and persistent sessions",
            "Optimized the interface for desktop and mobile devices",
        ],
        githubUrl: "https://github.com/brendanmcoyne/PMBL",
        liveUrl: "https://pmbl.vercel.app/",
    },
    {
        title: "Baseball Data Analysis Project",
        animation: "data",
        description:
            "A data science project analyzing how Major League Baseball payroll spending relates to team performance, playoff appearances, and championship success across 26 seasons.",
        languages: [
            "Python",
        ],
        technologies: [
            "Pandas",
            "NumPy",
            "Matplotlib",
            "Scikit-learn",
            "Pytest",
        ],
        highlights: [
            "Cleaned and standardized 26 years of MLB payroll and performance data",
            "Applied linear regression to evaluate the relationship between payroll and win percentage",
            "Used decision-tree classification and K-means clustering to examine playoff outcomes and spending tiers",
            "Created scatterplots, regression models, box plots, and cluster visualizations",
            "Added automated testing, Makefile commands, and a GitHub Actions workflow for reproducibility",
        ],
        githubUrl: "https://github.com/brendanmcoyne/Baseball-Data-Analysis-Project",
        liveUrl: "#",
    },
];

function Projects() {
    return (
        <Page>
            <BackgroundGlow />

            <Content>
                <Header>
                    <Sign>
                        <NeonText>Projects</NeonText>
                    </Sign>

                    <Introduction>
                        A selection of applications and research projects I have worked on,
                        including full-stack web development, data processing, artificial
                        intelligence, and distributed systems.
                    </Introduction>
                </Header>

                <ProjectGrid>
                    {projects.map((project, index) => (
                        <Reveal
                            key={project.title}
                            direction={index % 2 === 0 ? "right" : "left"}
                            delay={(index % 2) * 100}
                        >
                            <ProjectCard $featured={project.featured}>
                            <CardTop>
                                <ProjectNumber>
                                    {String(index + 1).padStart(2, "0")}
                                </ProjectNumber>

                                {project.featured && (
                                    <FeaturedLabel>Featured Project</FeaturedLabel>
                                )}
                            </CardTop>

                            <ProjectTitle>{project.title}</ProjectTitle>

                            <ProjectDescription>
                                {project.description}
                            </ProjectDescription>

                                <LanguageList>
                                    {project.languages.map((language) => (
                                        <LanguageLogo key={language} language={language}/>
                                    ))}
                                </LanguageList>

                                <TechnologyList>
                                    {project.technologies.map((technology) => (
                                        <Technology key={technology}>
                                            {technology}
                                        </Technology>
                                    ))}
                                </TechnologyList>

                            <Highlights>
                                {project.highlights.map((highlight) => (
                                    <Highlight key={highlight}>{highlight}</Highlight>
                                ))}
                            </Highlights>

                            <PixelAnimation type={project.animation} />

                                <CardFooter>
                                    {project.githubUrl && (
                                        <ProjectLink
                                            $color="gold"
                                            href={project.githubUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            View Code
                                        </ProjectLink>
                                    )}

                                    {project.liveUrl !== "#" && (
                                        <ProjectLink
                                            $color="pink"
                                            href={project.liveUrl}
                                            target="_blank"
                                            rel="noreferrer"
                                        >
                                            Live Site
                                        </ProjectLink>
                                    )}
                                </CardFooter>
                            </ProjectCard>
                        </Reveal>
                    ))}
                </ProjectGrid>

                <GitHubSection>
                    <div style={{maxWidth: "680px"}}>
                        <GitHubTitle>See what else I am building!</GitHubTitle>
                        <GitHubDescription>
                            Explore additional experiments, coursework, and development
                            projects on my GitHub profile.
                        </GitHubDescription>
                    </div>

                    <ProjectLink $color="green" href="https://github.com/brendanmcoyne" target="_blank" rel="noreferrer">
                        Visit GitHub
                    </ProjectLink>
                </GitHubSection>
            </Content>
        </Page>
    );
}

export default Projects;
