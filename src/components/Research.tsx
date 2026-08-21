import styled from "styled-components";
import PixelAnimation from "./PixelAnimation";

type ResearchPaper = {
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
    width: min(1120px, calc(100% - 2rem));
    margin: 0 auto;
    padding: 8rem 0 6rem;

    @media (max-width: 700px) {
        padding: 6rem 0 4rem;
    }
`;

const Eyebrow = styled.p`
    margin: 0 0 1rem;
    color: #5eead4;
    font-size: 0.78rem;
    font-weight: 700;
    letter-spacing: 0.18em;
    text-transform: uppercase;
`;

const ResearchList = styled.section`
    display: grid;
    gap: 2rem;
`;

const ResearchCard = styled.article`
    position: relative;
    padding: clamp(1.5rem, 4vw, 2.75rem);

    border: 1px solid rgba(148, 163, 184, 0.17);
    border-radius: 1.5rem;

    background:
            linear-gradient(
                    145deg,
                    rgba(255, 255, 255, 0.055),
                    rgba(255, 255, 255, 0.015)
            ),
            rgba(15, 23, 42, 0.52);

    box-shadow: 0 20px 70px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(18px);

    transition:
            transform 180ms ease,
            border-color 180ms ease,
            box-shadow 180ms ease;

    &:hover {
        transform: translateY(-3px);
        border-color: rgba(94, 234, 212, 0.4);
        box-shadow: 0 28px 80px rgba(0, 0, 0, 0.3);
    }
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

const Topic = styled.span`
    padding: 0.45rem 0.75rem;
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 999px;

    background: rgba(148, 163, 184, 0.06);

    color: #cbd5e1;
    font-size: 0.78rem;
    font-weight: 600;
`;

const Header = styled.header`
    max-width: 900px;
    margin-bottom: 4.5rem;
`;

const Title = styled.h1`
    max-width: 820px;
    margin: 0;

    font-size: clamp(3rem, 6vw, 5.25rem);
    line-height: 0.98;
    letter-spacing: -0.055em;

    color: #f8fafc;
`;

const AccentText = styled.span`
    color: #94a3b8;
`;

const Introduction = styled.p`
    max-width: 720px;
    margin: 1.75rem 0 0;

    color: #a8b3c5;
    font-size: clamp(1rem, 1.6vw, 1.15rem);
    line-height: 1.8;
`;

const ResearchBody = styled.div`
    max-width: 900px;
`;

const ResearchTitle = styled.h2`
    margin: 0;

    color: #f8fafc;
    font-size: clamp(1.7rem, 3vw, 2.5rem);
    line-height: 1.15;
    letter-spacing: -0.035em;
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

    color: #f8fafc;
    font-size: 0.78rem;
    font-weight: 800;

    letter-spacing: 0.12em;
    text-transform: uppercase;
`;

const Collaborators = styled.p`
    margin: 0;

    color: #94a3b8;
    font-size: 0.95rem;
    line-height: 1.6;
`;

const Links = styled.div`
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;

    margin-top: 2rem;
    padding-top: 1.5rem;

    border-top: 1px solid rgba(148, 163, 184, 0.12);
`;

const ResearchLink = styled.a`
    display: inline-flex;
    align-items: center;
    justify-content: center;

    padding: 0.7rem 1rem;

    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 0.7rem;

    background: rgba(148, 163, 184, 0.05);

    color: #f8fafc;
    font-size: 0.85rem;
    font-weight: 700;
    text-decoration: none;

    transition:
        color 160ms ease,
        border-color 160ms ease,
        background 160ms ease,
        transform 160ms ease;

    &:hover {
        color: #5eead4;
        border-color: rgba(94, 234, 212, 0.4);
        background: rgba(94, 234, 212, 0.06);
        transform: translateY(-1px);
    }

    @media (max-width: 500px) {
        width: 100%;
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

const paper: ResearchPaper[] = [
    {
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
            <BackgroundGlow />

            <Content>
                <Header>
                    <Eyebrow>Research</Eyebrow>

                    <Title>
                        Research into
                        <AccentText>
                            {" "}complex systems and intelligent software.
                        </AccentText>
                    </Title>

                    <Introduction>
                        My research interests include distributed systems,
                        artificial intelligence, and understanding how software
                        systems behave under complex conditions. These projects
                        combine implementation, experimentation, analysis, and
                        technical writing.
                    </Introduction>
                </Header>

                <ResearchList>
                    {paper.map((researchPaper) => (
                        <ResearchCard key={researchPaper.title}>
                            <ResearchMeta>
                                <span>{researchPaper.context}</span>
                                <span aria-hidden="true">•</span>
                                <span>{researchPaper.year}</span>
                            </ResearchMeta>

                            <ResearchBody>
                                <ResearchTitle>
                                    {researchPaper.title}
                                </ResearchTitle>

                                <Description>
                                    {researchPaper.description}
                                </Description>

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

                                {researchPaper.findings && (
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

                                <TopicList>
                                    {researchPaper.topics.map((topic) => (
                                        <Topic key={topic}>
                                            {topic}
                                        </Topic>
                                    ))}
                                </TopicList>

                                <PixelAnimation type="paper" />

                                <Links>
                                    <ResearchLink
                                        href={researchPaper.paperUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        Read Paper ↗
                                    </ResearchLink>

                                    <ResearchLink
                                        href={researchPaper.presentationUrl}
                                        download
                                    >
                                        Download Presentation ↓
                                    </ResearchLink>

                                    <ResearchLink
                                        href={researchPaper.codeUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        View Code ↗
                                    </ResearchLink>
                                </Links>
                            </ResearchBody>
                        </ResearchCard>
                    ))}
                </ResearchList>
            </Content>
        </Page>
    );
}