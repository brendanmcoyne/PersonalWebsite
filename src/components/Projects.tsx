import styled from "styled-components";
import PixelAnimation from "./PixelAnimation";
import Reveal from "./Reveal";

type Project = {
    title: string;
    description: string;
    technologies: string[];
    highlights: string[];
    githubUrl?: string;
    liveUrl?: string;
    featured?: boolean;
    animation: "rolls" | "baseball" | "network" | "data";
};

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
    margin-bottom: 4rem;
`;

const Eyebrow = styled.p`
    margin: 0 0 1rem;
    color: #5eead4;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
`;

const Title = styled.h1`
    max-width: 900px;
    margin: 0;
    font-size: clamp(2.75rem, 7vw, 5.75rem);
    line-height: 0.98;
    letter-spacing: -0.055em;
`;

const AccentText = styled.span`
    color: #94a3b8;
`;

const Introduction = styled.p`
    max-width: 720px;
    margin: 1.75rem 0 0;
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
    display: flex;
    min-height: ${({ $featured }) => ($featured ? "540px" : "500px")};
    flex-direction: column;
    padding: clamp(1.5rem, 4vw, 2.25rem);
    overflow: hidden;
    border: 1px solid
    ${({ $featured }) =>
    $featured ? "rgba(94, 234, 212, 0.4)" : "rgba(148, 163, 184, 0.17)"};
    border-radius: 1.4rem;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.055), rgba(255, 255, 255, 0.015)), rgba(15, 23, 42, 0.48);
    box-shadow: 0 20px 70px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(18px);
    transition: transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease;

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

    &:hover {
        transform: translateY(-6px);
        border-color: rgba(94, 234, 212, 0.55);
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.34);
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
    color: #64748b;
    font-family: "Courier New", monospace;
    font-size: 0.9rem;
    font-weight: 700;
`;

const FeaturedLabel = styled.span`
    padding: 0.45rem 0.8rem;
    border: 1px solid rgba(94, 234, 212, 0.25);
    border-radius: 999px;
    background: rgba(94, 234, 212, 0.08);
    color: #99f6e4;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
`;

const ProjectTitle = styled.h2`
    position: relative;
    z-index: 1;
    max-width: 700px;
    margin: 0;
    font-size: clamp(1.7rem, 4vw, 2.75rem);
    line-height: 1.1;
    letter-spacing: -0.035em;
    color: #bbbbbb;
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
    padding: 0.45rem 0.75rem;
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 999px;
    background: rgba(148, 163, 184, 0.06);
    color: #cbd5e1;
    font-size: 0.78rem;
    font-weight: 600;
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
    gap: 1.25rem;
    margin-top: auto;
    padding-top: 1.5rem;
    border-top: 1px solid rgba(148, 163, 184, 0.12);
`;

const ProjectLink = styled.a`
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    color: #f8fafc;
    font-size: 0.9rem;
    font-weight: 700;
    text-decoration: none;
    transition: color 160ms ease;

    &:hover {
        color: #5eead4;
    }

    &:focus-visible {
        border-radius: 0.25rem;
        outline: 2px solid #5eead4;
        outline-offset: 4px;
    }
`;

const Arrow = styled.span`
    font-size: 1rem;
    transition: transform 160ms ease;

    ${ProjectLink}:hover & {
        transform: translate(2px, -2px);
    }
`;

const GitHubSection = styled.section`
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2rem;
    margin-top: 1.25rem;
    padding: clamp(1.75rem, 5vw, 3rem);
    border: 1px solid rgba(148, 163, 184, 0.17);
    border-radius: 1.4rem;
    background: rgba(15, 23, 42, 0.5);

    @media (max-width: 700px) {
        align-items: flex-start;
        flex-direction: column;
    }
`;

const GitHubText = styled.div`
    max-width: 680px;
`;

const GitHubEyebrow = styled.p`
    margin: 0 0 0.6rem;
    color: #5eead4;
    font-size: 0.75rem;
    font-weight: 700;
    letter-spacing: 0.14em;
    text-transform: uppercase;
`;

const GitHubTitle = styled.h2`
    margin: 0;
    font-size: clamp(1.6rem, 4vw, 2.5rem);
    letter-spacing: -0.035em;
`;

const GitHubDescription = styled.p`
    margin: 0.75rem 0 0;
    color: #94a3b8;
    line-height: 1.7;
`;

const GitHubButton = styled.a`
    display: inline-flex;
    flex: 0 0 auto;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    min-height: 3.2rem;
    padding: 0.8rem 1.2rem;
    border-radius: 0.8rem;
    background: #5eead4;
    color: #07111c;
    font-size: 0.9rem;
    font-weight: 800;
    text-decoration: none;
    transition: transform 160ms ease, background 160ms ease;

    &:hover {
        transform: translateY(-2px);
        background: #99f6e4;
    }

    &:focus-visible {
        outline: 2px solid #f8fafc;
        outline-offset: 4px;
    }
`;

const projects: Project[] = [
    {
        title: "Rolls Game Website",
        animation: "rolls",
        description:
            "A full-stack collectible game where users earn images, track their progress, and trade collectibles with other players.",
        technologies: [
            "React",
            "TypeScript",
            "Node.js",
            "Express",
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
        featured: true,
    },
    {
        title: "Professional Baseball League Website",
        animation: "baseball",
        description:
            "A responsive full-stack website for a community baseball league, featuring player statistics, authentication, and season data.",
        technologies: [
            "React",
            "JavaScript",
            "Google OAuth",
            "CSV",
            "REST API",
        ],
        highlights: [
            "Displayed detailed player and team statistics",
            "Designed a CSV-based data processing pipeline",
            "Added Google OAuth login and persistent sessions",
            "Optimized the interface for desktop and mobile devices",
        ],
        githubUrl: "https://github.com/brendanmcoyne/PMBL",
        liveUrl: "#",
    },
    {
        title: "LLM Distributed Protocols Research",
        animation: "network",
        description:
            "Research exploring how large language models can recreate and reason about distributed-system protocols.",
        technologies: [
            "Python",
            "Distributed Systems",
            "LLMs",
            "Prompt Engineering",
            "Testing",
        ],
        highlights: [
            "Implemented and tested several distributed-system protocols",
            "Evaluated protocol correctness and fault tolerance",
            "Investigated prompt-engineering strategies",
            "Presented findings at the ACM PLDI conference",
        ],
        githubUrl: "https://github.com/brendanmcoyne",
    },
    {
        title: "Baseball Data Analysis Project",
        animation: "data",
        description:
            "A data science project analyzing how Major League Baseball payroll spending relates to team performance, playoff appearances, and championship success across 26 seasons.",
        technologies: [
            "Python",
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
        githubUrl:
            "https://github.com/brendanmcoyne/Baseball-Data-Analysis-Project",
    },
];

function Projects() {
    return (
        <Page>
            <BackgroundGlow />

            <Content>
                <Header>
                    <Eyebrow>Selected Work</Eyebrow>

                    <Title>
                        Projects that combine
                        <AccentText> software, systems, and creativity.</AccentText>
                    </Title>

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

                            <TechnologyList>
                                {project.technologies.map((technology) => (
                                    <Technology key={technology}>{technology}</Technology>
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
                                        href={project.githubUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Code
                                        <Arrow aria-hidden="true">↗</Arrow>
                                    </ProjectLink>
                                )}

                                {project.liveUrl && project.liveUrl !== "#" && (
                                    <ProjectLink
                                        href={project.liveUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Live Site
                                        <Arrow aria-hidden="true">↗</Arrow>
                                    </ProjectLink>
                                )}
                            </CardFooter>
                            </ProjectCard>
                        </Reveal>
                    ))}
                </ProjectGrid>

                <GitHubSection>
                    <GitHubText>
                        <GitHubEyebrow>More on GitHub</GitHubEyebrow>
                        <GitHubTitle>See what else I am building.</GitHubTitle>
                        <GitHubDescription>
                            Explore additional experiments, coursework, and development
                            projects on my GitHub profile.
                        </GitHubDescription>
                    </GitHubText>

                    <GitHubButton
                        href="https://github.com/brendanmcoyne"
                        target="_blank"
                        rel="noreferrer"
                    >
                        Visit GitHub
                        <Arrow aria-hidden="true">↗</Arrow>
                    </GitHubButton>
                </GitHubSection>
            </Content>
        </Page>
    );
}

export default Projects;
