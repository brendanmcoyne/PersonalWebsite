import styled, { keyframes } from "styled-components";
import PixelAnimation from "./PixelAnimation";
import LanguageLogo from "./Logos";
import { Sign, NeonText } from "./NeonStyles"

type Project = {
    color: LinkColor;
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
    isolation: isolate;
    color: #f8fafc;
    background-color: #080a0f;
    background-size: 80px 40px;
    background-image:
            linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);

    &::before {
        position: absolute;
        inset: 0;

        background: radial-gradient(ellipse at top, transparent, rgba(0, 0, 0, 0.65));

        content: "";
        pointer-events: none;
        z-index: -1;
    }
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
    align-items: stretch;
    gap: 1.25rem;

    & > * {
        display: flex;
        flex-direction: column;
        min-width: 0;
    }

    @media (max-width: 850px) {
        grid-template-columns: 1fr;
    }
`;

const ProjectCard = styled.article<{ $featured?: boolean }>`
    position: relative;
    isolation: isolate;
    display: flex;
    min-height: 500px;
    flex-direction: column;
    padding: clamp(1.5rem, 4vw, 2.25rem);
    overflow: hidden;
    border: 1px solid
    ${({ $featured }) =>
    $featured ? "rgba(94, 234, 212, 0.4)" : "rgba(148, 163, 184, 0.17)"};
    transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;
    border-radius: 0.75rem;

    flex: 1;
    width: 100%;
    box-sizing: border-box;

    border: 2px solid ${({ $featured }) =>
            $featured ? "#d5ffe2" : "#c9faff"};

    background: #080a0f;

    box-shadow: ${({ $featured }) =>
            $featured
                    ? `inset 0 0 5px #20ff69, inset 0 0 15px #20ff6980, inset 0 0 30px #20ff6930`
                    : `inset 0 0 5px #00dfff, inset 0 0 15px #00dfff80, inset 0 0 30px #00dfff30`};

    @media (max-width: 850px) {
        min-height: auto;

        ${({ $featured }) => $featured && `grid-column: auto;`};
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
    font-size: 1.8rem;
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

    text-shadow: 0 0 4px #20ff69, 0 0 10px #20ff69;
    box-shadow: 0 0 5px #20ff69, 0 0 14px #20ff69, inset 0 0 5px #20ff69;

    animation: ${Flicker("green")} 13s steps(1, end) infinite;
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
    padding-top: 1.5rem;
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
    border-radius: 0.75rem;

    border: 2px solid #d5ffe2;
    background: #080a0f;
    box-shadow: inset 0 0 5px #20ff69, inset 0 0 15px #20ff6980, inset 0 0 30px #20ff6930;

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

const CardBottom = styled.div`
    display: flex;
    flex-direction: column;

    width: 100%;
    margin-top: auto;
    flex-shrink: 0;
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
        color: "green",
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
            "Integrated external sports data into a full-stack application",
            "Developed dynamic interfaces for managing fantasy football rosters",
            "Connected frontend interfaces to backend services through REST APIs",
            "Integrated Supabase authentication and SQL data storage",
        ],
        githubUrl: "https://github.com/brendanmcoyne/FantasyCollegeFootball",
        liveUrl: "https://fantasy-college-football.vercel.app/",
        featured: true,
    },
    {
        title: "Rolls Game Website",
        animation: "rolls",
        color: "pink",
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
            "Developed backend endpoints using Node.js and Express",
            "Designed relational database structures for user inventories",
            "Implemented server-side logic for multiplayer trading",
            "Built interactive interfaces for browsing and managing collectibles",
            "Integrated frontend game mechanics with persistent backend data",
        ],
        githubUrl: "https://github.com/brendanmcoyne/Rolls",
        liveUrl: "#",
    },
    {
        title: "Professional Baseball League Website",
        animation: "baseball",
        color: "cyan",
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
            "Transformed CSV data into structured application data",
            "Added Google OAuth login and persistent sessions",
            "Developed an interactive player comparison system",
            "Optimized the interface for desktop and mobile devices",
            "Implemented dynamic navigation using React Router",
            "Designed interactive data-driven interfaces for league participants",
        ],
        githubUrl: "https://github.com/brendanmcoyne/PMBL",
        liveUrl: "https://pmbl.vercel.app/",
    },
    {
        title: "Baseball Data Analysis Project",
        animation: "data",
        color: "gold",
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
            "Documented research methodology and analytical limitations",
        ],
        githubUrl: "https://github.com/brendanmcoyne/Baseball-Data-Analysis-Project",
        liveUrl: "#",
    },
];

function Projects() {
    return (
        <Page>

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
                        <div>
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

                                <CardBottom>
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
                                </CardBottom>
                            </ProjectCard>
                        </div>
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
