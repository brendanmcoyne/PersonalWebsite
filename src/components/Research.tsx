import styled, { keyframes } from "styled-components";
import PixelAnimation from "./PixelAnimation";
import { Sign, NeonText } from "./NeonStyles";

type ResearchPaper = {
    animations: ("network" | "verification" | "masking" | "trajectory")[];
    title: string;
    description: string;
    context: string;
    year: string;
    authors?: string[];
    topics: string[];
    contributions: string[];
    findings: string[];
    paperUrl: string;
    codeUrl: string;
    presentation: string;
    presentationUrl: string;
};

type LinkColor = "cyan" | "pink" | "gold" | "green";

const linkColors = {
    cyan: {
        lit: "#c9faff",
        glow: "#00dfff",
        off: "#24363b",
        duration: 9,
        delay: -3
    },
    pink: {
        lit: "#fff0f8",
        glow: "#ff279c",
        off: "#503044",
        duration: 13,
        delay: -5
    },
    gold: {
        lit: "#fff4bd",
        glow: "#ffc52e",
        off: "#514321",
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

const flicker = ($color: LinkColor) => keyframes`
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
            linear-gradient(
                    rgba(255, 255, 255, 0.025) 1px,
                    transparent 1px
            ),
            linear-gradient(
                    90deg,
                    rgba(255, 255, 255, 0.025) 1px,
                    transparent 1px
            );

    &::before {
        position: absolute;
        inset: 0;

        background: radial-gradient(
                ellipse at top,
                transparent,
                rgba(0, 0, 0, 0.65)
        );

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

const ResearchList = styled.section`
    display: grid;
    gap: 2rem;
`;

const ResearchCard = styled.article`
    position: relative;
    isolation: isolate;
    display: flex;
    flex-direction: column;
    width: 100%;
    box-sizing: border-box;
    padding: clamp(1.5rem, 4vw, 2.25rem);
    overflow: hidden;
    border: 2px solid #c9faff;
    border-radius: 0.75rem;
    background: #080a0f;
    box-shadow: inset 0 0 5px #00dfff, inset 0 0 15px #00dfff80, inset 0 0 30px #00dfff30;
`;

const ResearchMeta = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    margin-bottom: 1.25rem;

    color: #94a3b8;
    font-size: 0.85rem;
    font-weight: 600;
`;

const TopicList = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-top: 1.5rem;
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

const ResearchBody = styled.div`
    display: flex;
    flex-direction: column;
    flex: 1;
    width: 100%;
    min-width: 0;
`;

const ResearchTitle = styled.h2`
    position: relative;
    z-index: 1;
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

const Description = styled.p`
    max-width: 760px;
    margin: 1.25rem 0 0;

    color: #a8b3c5;
    font-size: 1rem;
    line-height: 1.75;
`;

const SectionHeading = styled.h3`
    margin: 2rem 0 0.8rem;
    color: #fff4bd;
    font-family: "Chakra Petch", sans-serif;
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    text-shadow: 0 0 4px #ffc52e, 0 0 10px #ffc52e50;
`;

const Collaborators = styled.p`
    margin: 0;

    color: #94a3b8;
    font-size: 0.95rem;
    line-height: 1.6;
`;

const Links = styled.div`
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));

    gap: 1.5rem;

    width: 100%;
    max-width: 800px;

    margin: 2rem auto 0;
    padding-top: 1.5rem;

    @media (max-width: 700px) {
        grid-template-columns: 1fr;
        max-width: 300px;
    }
`;

const ResearchLink = styled.a<{ $color: LinkColor }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 0.8rem 1.2rem;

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

    width: 100%;
    min-height: 54px;
    box-sizing: border-box;
    text-align: center;
    
    text-shadow:
        0 0 4px ${({ $color }) => linkColors[$color].glow},
        0 0 10px ${({ $color }) => linkColors[$color].glow};

    box-shadow:
        0 0 5px ${({ $color }) => linkColors[$color].glow},
        0 0 14px ${({ $color }) => linkColors[$color].glow},
        inset 0 0 5px ${({ $color }) => linkColors[$color].glow};

    animation:
        ${({ $color }) => flicker($color)}
        ${({ $color }) => linkColors[$color].duration}s
        steps(1, end)
        infinite;

    animation-delay:
        ${({ $color }) => linkColors[$color].delay}s;

    &:hover,
    &:focus-visible {
        animation: none;

        color: ${({ $color }) => linkColors[$color].lit};

        border-color: ${({ $color }) => linkColors[$color].lit};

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
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const ContributionList = styled.ul`
    display: grid;
    gap: 0.5rem;
    margin: 0;
    padding: 0;
    list-style: none;
`;

const Contribution = styled.li`
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;

    color: #cbd5e1;
    font-size: 0.95rem;
    line-height: 1.55;

    &::before {
        flex: 0 0 auto;
        width: 0.35rem;
        height: 0.35rem;
        margin-top: 0.55rem;

        border-radius: 50%;
        background: #5eead4;
        box-shadow: 0 0 12px rgba(94, 234, 212, 0.6);

        content: "";
    }
`;

const Topics = styled.span`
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

const AnimationRow = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    justify-content: center;
    align-items: center;

    width: 100%;
    gap: 2rem;

    margin-top: 2rem;
    padding-top: 1rem;

    & > div {
        width: 100%;
        min-width: 0;
        margin-top: 0;
    }

    @media (max-width: 600px) {
        grid-template-columns: 1fr;
        gap: 0.5rem;
    }
`;

const PaperNumber = styled.span`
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

const CardTop = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 1rem;
    margin-bottom: 2rem;

    @media (max-width: 700px) {
        flex-direction: column;
        align-items: flex-start;
    }
`;

const CardBottom = styled.div`
    display: flex;
    flex-direction: column;

    width: 100%;
    margin-top: auto;
    flex-shrink: 0;
`;

const paper: ResearchPaper[] = [
    {
        animations: ["network", "verification"],

        title: "Testing LLM-Generated Distributed Protocol Code",

        description:
            "Research investigating the reliability of Large Language Models for generating and completing concurrent and distributed systems code. We developed a structured evaluation framework for testing LLM-generated implementations of stateful distributed protocols under realistic network failures.",

        context:
            "Boston University — Research with Professor Ankush Das · Published at PAgE 2026",

        year: "2025 - 2026",

        authors: [
            "Ankush Das",
            "Brendan Coyne",
        ],

        topics: [
            "Large Language Models",
            "Distributed Systems",
            "Agentic AI",
            "Two-Phase Commit",
            "Ring Election",
            "Raft Consensus",
            "Fault Tolerance",
            "Python",
        ],

        contributions: [
            "Developed a framework for evaluating LLM-generated distributed protocol code",
            "Implemented and tested Two-Phase Commit, Ring Election, and Raft protocol environments",
            "Built a simulated network layer capable of injecting message loss, delay, duplication, and other failures",
            "Designed experiments for LLM code generation and code completion tasks",
            "Evaluated generated implementations for correctness and robustness under network failures",
            "Compared the performance of multiple LLMs across distributed protocols of varying complexity",
            "Co-authored the resulting ACM workshop paper",
        ],

        findings: [
            "LLMs performed better on simpler distributed protocols and code completion tasks",
            "Performance decreased as protocol complexity increased, particularly for consensus algorithms such as Raft",
            "LLM-generated implementations showed inconsistent behavior when debugging failures",
            "Model size alone was not a reliable predictor of performance",
            "The results show the importance of systematic testing and verification for AI-generated distributed systems code",
        ],

        paperUrl:
            "https://dl.acm.org/doi/10.1145/3819802.3820581",

        presentationUrl:
            "/research/LLM-Generated Distributed Protocol Code.pptx",

        codeUrl:
            "https://github.com/ankushdas/LLM-DistributedProtocols",

        presentation:
            "2026 ACM SIGPLAN International Workshop on Principles of Agentic Engineering (PAgE)",
    },

    {
        animations: ["masking", "trajectory"],

        title:
            "Ghost-Free SLAM: Recovering Static Scene Geometry in Crowded Dynamic Environments",

        description:
            "A computer vision research project investigating whether removing dynamic objects from RGB-D image sequences can improve visual SLAM localization in crowded indoor environments. We compared baseline ORB-SLAM3 against segmentation-based masking and masking combined with geometric reprojection.",

        context:
            "Boston University — CS585: Image and Video Computing · Course Research Paper",

        year: "2026",

        authors: [
            "Mansi Singh",
            "Bhoomika Monthy Rajashekar",
            "Devinn Chi",
            "Tianqin Fu",
            "Brendan Coyne",
        ],

        topics: [
            "Computer Vision",
            "Visual SLAM",
            "ORB-SLAM3",
            "YOLO",
            "RGB-D",
            "Instance Segmentation",
            "Geometric Reprojection",
            "Python",
        ],

        contributions: [
            "Managed preparation of the TUM RGB-D datasets used for the experiments",
            "Automated experiment execution across baseline, masked, and reprojection configurations",
            "Computed Absolute Trajectory Error (ATE) statistics",
            "Generated visual comparisons of trajectory performance",
            "Collaborated on the final research paper and presentation",
        ],

        findings: [
            "Segmentation masking improved trajectory accuracy by about 80% in moderately dynamic scenes",
            "Masking improved trajectory accuracy by up to 92% in highly dynamic scenes",
            "Masking degraded performance in low-dynamic scenes because useful static features were removed",
            "Geometric reprojection provided only marginal additional improvement beyond segmentation masking",
        ],

        paperUrl:
            "/research/CS585_Ghost_Free_SLAM.pdf",

        presentationUrl:
            "/research/CS585 Ghost Free Slam.pptx",

        codeUrl:
            "https://github.com/Mansi-1120/Ghost-free-slam",

        presentation:
            "Boston University CS585 Course Research",
    },
];

export default function Research() {
    return (
        <Page>
            <Content>
                <Header>
                    <Sign>
                        <NeonText>Research</NeonText>
                    </Sign>

                    <Introduction>
                        My research interests include distributed systems,
                        artificial intelligence, and understanding how software
                        systems behave under complex conditions. These projects
                        combine implementation, experimentation, analysis, and
                        technical writing.
                    </Introduction>
                </Header>

                <ResearchList>
                    {paper.map((researchPaper, index) => (
                        <div>
                            <ResearchCard>
                                <CardTop>
                                    <PaperNumber>
                                        {String(index + 1).padStart(2, "0")}
                                    </PaperNumber>

                                    <ResearchMeta>
                                        <span>
                                            {researchPaper.context}
                                        </span>

                                        <span aria-hidden="true">•</span>

                                        <span>
                                            {researchPaper.year}
                                        </span>
                                    </ResearchMeta>
                                </CardTop>

                                <ResearchBody>
                                    <ResearchTitle>
                                        {researchPaper.title}
                                    </ResearchTitle>

                                    <Description>
                                        {researchPaper.description}
                                    </Description>

                                    <TopicList>
                                        {researchPaper.topics.map((topic) => (
                                            <Topics key={topic}>
                                                {topic}
                                            </Topics>
                                        ))}
                                    </TopicList>

                                    {researchPaper.authors && (
                                        <>
                                            <SectionHeading>
                                                Collaborators
                                            </SectionHeading>

                                            <Collaborators>
                                                {researchPaper.authors.join(", ")}
                                            </Collaborators>
                                        </>
                                    )}

                                    <SectionHeading>
                                        My Contribution
                                    </SectionHeading>

                                    <ContributionList>
                                        {researchPaper.contributions.map(
                                            (contribution) => (
                                                <Contribution key={contribution}>
                                                    {contribution}
                                                </Contribution>
                                            )
                                        )}
                                    </ContributionList>

                                    {researchPaper.findings.length > 0 && (
                                        <>
                                            <SectionHeading>
                                                Key Findings
                                            </SectionHeading>

                                            <ContributionList>
                                                {researchPaper.findings.map(
                                                    (finding) => (
                                                        <Contribution key={finding}>
                                                            {finding}
                                                        </Contribution>
                                                    )
                                                )}
                                            </ContributionList>
                                        </>
                                    )}

                                    <CardBottom>
                                        <AnimationRow>
                                            {researchPaper.animations.map(
                                                (animation) => (
                                                    <PixelAnimation
                                                        key={animation}
                                                        type={animation}
                                                    />
                                                )
                                            )}
                                        </AnimationRow>

                                        <Links>
                                            <ResearchLink
                                                $color="cyan"
                                                href={researchPaper.paperUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                Read Paper
                                            </ResearchLink>

                                            <ResearchLink
                                                $color="pink"
                                                href={researchPaper.presentationUrl}
                                                download
                                            >
                                                Download Presentation
                                            </ResearchLink>

                                            <ResearchLink
                                                $color="gold"
                                                href={researchPaper.codeUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                            >
                                                View Code
                                            </ResearchLink>
                                        </Links>
                                    </CardBottom>
                                </ResearchBody>
                            </ResearchCard>
                        </div>
                    ))}
                </ResearchList>
            </Content>
        </Page>
    );
}