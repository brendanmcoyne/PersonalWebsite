import { styled } from "styled-components";
import {createBrowserRouter, Link, Route, RouterProvider, Routes, useLocation,} from "react-router-dom";
import { useEffect, useState } from "react";

import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Research from "./components/Research";
import PixelSign from "./components/PixelSign";
import Reveal from "./components/Reveal";
import AnimatedBackground from "./components/AnimatedBackground";

const skills = [
    "React",
    "TypeScript",
    "JavaScript",
    "Python",
    "Next.js",
    "HTML",
    "CSS",
    "Java",
    "C#",
    "SQL",
];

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
  width: 100%;
  overflow: hidden;
  color: #f8fafc;
`;

const Hero = styled.section`
  position: relative;
  display: flex;
  align-items: center;
  min-height: calc(100vh - 90px);
  padding: 7rem 1.5rem 6rem;
`;

const HeroGlow = styled.div`
  position: absolute;
  top: 5%;
  right: 5%;
  width: 34rem;
  height: 34rem;
  border-radius: 50%;
  background: rgba(94, 234, 212, 0.09);
  filter: blur(110px);
  pointer-events: none;
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  width: min(1120px, 100%);
  margin: 0 auto;
`;

const Availability = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.65rem;
  margin-bottom: 1.75rem;
  padding: 0.55rem 0.85rem;
  border: 1px solid rgba(94, 234, 212, 0.22);
  border-radius: 999px;
  background: rgba(94, 234, 212, 0.06);
  color: #99f6e4;
  font-size: 0.8rem;
  font-weight: 700;
`;

const StatusDot = styled.span`
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: #5eead4;
  box-shadow: 0 0 12px rgba(94, 234, 212, 0.8);
`;

const HeroTitle = styled.h1`
  max-width: 1050px;
  margin: 0;
  color: #f8fafc;
  font-size: clamp(3.2rem, 8vw, 7rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.065em;
`;

const MutedTitle = styled.span`
  display: block;
  color: #94a3b8;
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
  gap: 0.9rem;
  margin-top: 2rem;
`;

const PrimaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  min-height: 3.2rem;
  padding: 0.85rem 1.25rem;
  border-radius: 0.8rem;
  background: #5eead4;
  color: #07111c;
  font-size: 0.9rem;
  font-weight: 800;
  text-decoration: none;
  transition:
    transform 160ms ease,
    background 160ms ease,
    box-shadow 160ms ease;

  &:hover {
    transform: translateY(-2px);
    background: #99f6e4;
    box-shadow: 0 12px 35px rgba(94, 234, 212, 0.18);
  }

  &:focus-visible {
    outline: 2px solid #f8fafc;
    outline-offset: 4px;
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 3.2rem;
  padding: 0.85rem 1.25rem;
  border: 1px solid rgba(148, 163, 184, 0.25);
  border-radius: 0.8rem;
  background: rgba(15, 23, 42, 0.45);
  color: #f8fafc;
  font-size: 0.9rem;
  font-weight: 800;
  text-decoration: none;
  transition:
    transform 160ms ease,
    border-color 160ms ease,
    background 160ms ease;

  &:hover {
    transform: translateY(-2px);
    border-color: rgba(94, 234, 212, 0.5);
    background: rgba(30, 41, 59, 0.65);
  }
`;

const Arrow = styled.span`
  transition: transform 160ms ease;

  a:hover & {
    transform: translate(2px, -2px);
  }
`;

const QuickLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  margin-top: 2rem;
`;

const ExternalLink = styled.a`
  color: #94a3b8;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;
  transition: color 160ms ease;

  &:hover {
    color: #5eead4;
  }
`;

const AboutSection = styled.section`
  width: min(1120px, calc(100% - 3rem));
  margin: 0 auto;
  padding: 7rem 0;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
`;

const SectionLabel = styled.p`
  margin: 0 0 1rem;
  color: #5eead4;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.18em;
  text-transform: uppercase;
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

const SectionTitle = styled.h2`
  margin: 0;
  color: #f8fafc;
  font-size: clamp(2rem, 5vw, 4rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.045em;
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

const FeaturedSection = styled.section`
  width: min(1120px, calc(100% - 3rem));
  margin: 0 auto;
  padding: 7rem 0;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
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

const ViewAllLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  color: #f8fafc;
  font-size: 0.9rem;
  font-weight: 700;
  text-decoration: none;

  &:hover {
    color: #5eead4;
  }
`;

const ProjectPreviewGrid = styled.div`
  display: grid;
  gap: 1rem;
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
  transition:
    transform 180ms ease,
    border-color 180ms ease,
    background 180ms ease;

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

const ProjectPreviewContent = styled.div``;

const ProjectPreviewTitle = styled.h3`
  margin: 0;
  color: #f8fafc;
  font-size: clamp(1.4rem, 4vw, 2rem);
  letter-spacing: -0.025em;
`;

const ProjectPreviewDescription = styled.p`
  max-width: 700px;
  margin: 0.75rem 0 0;
  color: #94a3b8;
  line-height: 1.7;
`;

const TagList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.25rem;
`;

const Tag = styled.span`
  padding: 0.4rem 0.7rem;
  border: 1px solid rgba(148, 163, 184, 0.18);
  border-radius: 999px;
  color: #cbd5e1;
  font-size: 0.75rem;
  font-weight: 700;
`;

const SkillsSection = styled.section`
  width: min(1120px, calc(100% - 3rem));
  margin: 0 auto;
  padding: 7rem 0;
  border-top: 1px solid rgba(148, 163, 184, 0.14);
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
  gap: 0.75rem;
  margin-top: 2.5rem;
`;

const Skill = styled.span`
  padding: 0.75rem 1rem;
  border: 1px solid rgba(148, 163, 184, 0.17);
  border-radius: 0.75rem;
  background: rgba(15, 23, 42, 0.45);
  color: #cbd5e1;
  font-size: 0.9rem;
  font-weight: 700;
`;

const ContactBanner = styled.section`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 3rem;
  width: min(1120px, calc(100% - 3rem));
  margin: 0 auto 5rem;
  padding: clamp(2rem, 6vw, 4rem);
  border: 1px solid rgba(94, 234, 212, 0.24);
  border-radius: 1.5rem;
  background:
    radial-gradient(
      circle at top right,
      rgba(94, 234, 212, 0.12),
      transparent 20rem
    ),
    rgba(15, 23, 42, 0.6);
  text-align: left;

  @media (max-width: 750px) {
    align-items: flex-start;
    flex-direction: column;
  }
`;

const ContactBannerText = styled.div`
  max-width: 720px;
`;

const ContactBannerTitle = styled.h2`
  margin: 0;
  color: #f8fafc;
  font-size: clamp(2rem, 5vw, 3.5rem);
  line-height: 1.05;
  letter-spacing: -0.045em;
`;

const ContactBannerDescription = styled.p`
  margin: 1rem 0 0;
  color: #94a3b8;
  line-height: 1.7;
`;

type AnimatedIntroductionProps = {
    $isHighlighted: boolean;
    $isBold: boolean;
};

const AnimatedIntroduction = styled.span<AnimatedIntroductionProps>`
    position: relative;
    display: inline-block;
    min-height: 1em;
    font-weight: ${({ $isBold }) => ($isBold ? 800 : 400)};
    transition: none;

    &::after {
        content: "";
        position: absolute;
        inset: -0.04em -0.08em;
        z-index: -1;
        background: #0078D7;
        transform: scaleX(
                ${({ $isHighlighted }) => ($isHighlighted ? 1 : 0)}
        );
        transform-origin: left;
        transition: transform 180ms ease-out;
    }
`;

const TypingCursor = styled.span`
  display: inline-block;
  width: 0.07em;
  height: 0.82em;
  margin-left: 0.08em;
  background: currentColor;
  vertical-align: -0.03em;
  animation: cursorBlink 700ms steps(1) infinite;

  @keyframes cursorBlink {
    0%,
    45% {
      opacity: 1;
    }

    46%,
    100% {
      opacity: 0;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
  }
`;

let hasHeroAnimationPlayed = false;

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

function AnimatedHeroIntroduction() {
    const fullText = "Hi, I’m Brendan.";
    const [shouldAnimate] = useState(() => !hasHeroAnimationPlayed);

    const [displayedText, setDisplayedText] = useState(
        shouldAnimate ? "" : fullText
    );
    const [isHighlighted, setIsHighlighted] = useState(false);
    const [isBold, setIsBold] = useState(!shouldAnimate);
    const [isFinished, setIsFinished] = useState(!shouldAnimate);

    useEffect(() => {
        if (!shouldAnimate) {
            return;
        }

        hasHeroAnimationPlayed = true;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if (prefersReducedMotion) {
            const reducedMotionTimeout = window.setTimeout(() => {
                setDisplayedText(fullText);
                setIsBold(true);
                setIsFinished(true);
            }, 0);

            return () => {
                window.clearTimeout(reducedMotionTimeout);
            };
        }

        let characterIndex = 0;

        let highlightTimeout:
            | ReturnType<typeof window.setTimeout>
            | undefined;
        let boldTimeout:
            | ReturnType<typeof window.setTimeout>
            | undefined;
        let finishTimeout:
            | ReturnType<typeof window.setTimeout>
            | undefined;

        const typingInterval = window.setInterval(() => {
            characterIndex += 1;
            setDisplayedText(fullText.slice(0, characterIndex));

            if (characterIndex >= fullText.length) {
                window.clearInterval(typingInterval);

                highlightTimeout = window.setTimeout(() => {
                    setIsHighlighted(true);
                }, 450);

                boldTimeout = window.setTimeout(() => {
                    setIsBold(true);
                }, 1000);

                finishTimeout = window.setTimeout(() => {
                    setIsHighlighted(false);
                    setIsFinished(true);
                }, 1300);
            }
        }, 90);

        return () => {
            window.clearInterval(typingInterval);

            if (highlightTimeout !== undefined) {
                window.clearTimeout(highlightTimeout);
            }

            if (boldTimeout !== undefined) {
                window.clearTimeout(boldTimeout);
            }

            if (finishTimeout !== undefined) {
                window.clearTimeout(finishTimeout);
            }
        };
    }, [shouldAnimate]);

    return (
        <AnimatedIntroduction
            $isHighlighted={isHighlighted}
            $isBold={isBold}
            aria-label={fullText}
        >
            <span aria-hidden="true">{displayedText}</span>

            {!isFinished && <TypingCursor aria-hidden="true" />}
        </AnimatedIntroduction>
    );
}

function Home() {
    return (
        <HomePage>
            <Hero>
                <HeroGlow />

                <HeroContent>
                    <Availability>
                        <StatusDot />
                        Open to software development opportunities
                    </Availability>

                    <HeroTitle>
                        <AnimatedHeroIntroduction />

                        <MutedTitle>
                            I build software that turns ideas into useful experiences.
                        </MutedTitle>
                    </HeroTitle>

                    <HeroDescription>
                        I’m a computer science student at Boston University with experience
                        in full-stack web development, artificial intelligence, distributed
                        systems, and data-driven applications.
                    </HeroDescription>

                    <HeroButtons>
                        <PrimaryButton to="/projects">
                            View My Projects
                            <Arrow aria-hidden="true">↗</Arrow>
                        </PrimaryButton>

                        <SecondaryButton to="/contact">
                            Contact Me
                        </SecondaryButton>
                    </HeroButtons>

                    <QuickLinks>
                        <ExternalLink
                            href="https://github.com/brendanmcoyne"
                            target="_blank"
                            rel="noreferrer"
                        >
                            GitHub ↗
                        </ExternalLink>

                        <ExternalLink
                            href="https://www.linkedin.com/in/brendanmcoyne/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            LinkedIn ↗
                        </ExternalLink>

                        <ExternalLink href="mailto:brendanmcoyne04@gmail.com">
                            Email ↗
                        </ExternalLink>
                    </QuickLinks>

                    <PixelSign />
                </HeroContent>
            </Hero>

            <AboutSection>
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
            </AboutSection>

            <FeaturedSection>
                <SectionHeader>
                    <div>
                        <SectionLabel>Featured Work</SectionLabel>
                        <SectionTitle>Projects I’ve worked on.</SectionTitle>
                    </div>

                    <ViewAllLink to="/projects">
                        View all projects
                        <Arrow aria-hidden="true">↗</Arrow>
                    </ViewAllLink>
                </SectionHeader>

                <ProjectPreviewGrid>
                    <ProjectPreview>
                        <ProjectNumber>01</ProjectNumber>

                        <ProjectPreviewContent>
                            <ProjectPreviewTitle>
                                Rolls Game Website
                            </ProjectPreviewTitle>

                            <ProjectPreviewDescription>
                                A full-stack collectible game with timed rewards, user
                                progression, persistent data, trading, and email notifications.
                            </ProjectPreviewDescription>

                            <TagList>
                                <Tag>React</Tag>
                                <Tag>Full Stack</Tag>
                                <Tag>Backend</Tag>
                            </TagList>
                        </ProjectPreviewContent>
                    </ProjectPreview>

                    <ProjectPreview>
                        <ProjectNumber>02</ProjectNumber>

                        <ProjectPreviewContent>
                            <ProjectPreviewTitle>
                                Baseball League Website
                            </ProjectPreviewTitle>

                            <ProjectPreviewDescription>
                                A responsive league website featuring detailed player
                                statistics, CSV data processing, and Google authentication.
                            </ProjectPreviewDescription>

                            <TagList>
                                <Tag>React</Tag>
                                <Tag>Google OAuth</Tag>
                                <Tag>Data Processing</Tag>
                            </TagList>
                        </ProjectPreviewContent>
                    </ProjectPreview>

                    <ProjectPreview>
                        <ProjectNumber>03</ProjectNumber>

                        <ProjectPreviewContent>
                            <ProjectPreviewTitle>
                                Distributed Systems Research
                            </ProjectPreviewTitle>

                            <ProjectPreviewDescription>
                                Research examining how large language models can recreate and
                                reason about distributed-system protocols.
                            </ProjectPreviewDescription>

                            <TagList>
                                <Tag>Python</Tag>
                                <Tag>LLMs</Tag>
                                <Tag>Distributed Systems</Tag>
                            </TagList>
                        </ProjectPreviewContent>
                    </ProjectPreview>
                </ProjectPreviewGrid>
            </FeaturedSection>

            <SkillsSection>
                <SectionLabel>Technologies</SectionLabel>

                <SkillsHeader>
                    <SectionTitle>Tools I use to build.</SectionTitle>

                    <SkillsDescription>
                        I work across frontend development, backend logic, data processing,
                        and software research.
                    </SkillsDescription>
                </SkillsHeader>

                <SkillList>
                    {skills.map((skill, index) => (
                        <Reveal
                            key={skill}
                            direction="up"
                            delay={index * 60}
                            distance={15}
                        >
                            <Skill>{skill}</Skill>
                        </Reveal>
                    ))}
                </SkillList>
            </SkillsSection>

            <ContactBanner>
                <ContactBannerText>
                    <SectionLabel>Let’s Connect</SectionLabel>

                    <ContactBannerTitle>
                        Have a project or opportunity in mind?
                    </ContactBannerTitle>

                    <ContactBannerDescription>
                        I’m always interested in discussing new ideas, development
                        opportunities, and collaborative projects.
                    </ContactBannerDescription>
                </ContactBannerText>

                <PrimaryButton to="/contact">
                    Send Me a Message
                    <Arrow aria-hidden="true">↗</Arrow>
                </PrimaryButton>
            </ContactBanner>
        </HomePage>
    );
}

function Root() {
    const location = useLocation();

    return (
        <Background>
            <AnimatedBackground />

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

const router = createBrowserRouter([
    {
        path: "*",
        Component: Root,
    },
]);

export default function App() {
    return <RouterProvider router={router} />;
}