import styled, { keyframes } from "styled-components";
import type { ReactNode } from "react";
import { useState, useEffect } from "react";

type PixelAnimationProps = {
    type:
        | "rolls"
        | "baseball"
        | "football"
        | "network"
        | "data"
        | "paper"
        | "verification"
        | "masking"
        | "trajectory";
};

type TubeColor = "gold" | "cyan" | "pink" | "green";

const colors = {
    gold: {
        lit: "#fff4bd",
        glow: "#ffc52e",
        off: "#514321",
    },
    cyan: {
        lit: "#c9faff",
        glow: "#00dfff",
        off: "#24363b",
    },
    pink: {
        lit: "#fff0f8",
        glow: "#ff279c",
        off: "#503044",
    },
    green: {
        lit: "#d5ffe2",
        glow: "#20ff69",
        off: "#243c2b",
    },
};

const illuminate = ($color: TubeColor) => keyframes`
    0% {
        stroke: ${colors[$color].lit};

        filter:
            drop-shadow(0 0 2px ${colors[$color].glow})
            drop-shadow(0 0 5px ${colors[$color].glow});
    }

    25%, 100% {
        stroke: ${colors[$color].off};

        filter: none;
    }
`;

const Container = styled.div`
    position: relative;

    display: flex;
    align-items: center;
    justify-content: center;

    width: 100%;
    height: 130px;

    margin-top: 2rem;
    padding: 0.75rem 0;

    box-sizing: border-box;

    border-top: 1px solid rgba(0, 223, 255, 0.15);
`;

const NeonSVG = styled.svg`
    width: 100%;
    height: 100%;
    max-width: 420px;

    overflow: visible;
`;

const Tube = styled.g<{ $color: TubeColor }>`
    fill: none;

    stroke: ${({ $color }) => colors[$color].lit};

    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;

    filter:
            drop-shadow(0 0 2px ${({ $color }) => colors[$color].glow})
            drop-shadow(0 0 5px ${({ $color }) => colors[$color].glow});
`;

const AnimatedTube = styled(Tube)<{ $frame: number; $duration: number }>`
    stroke: ${({ $color }) => colors[$color].off};

    filter: none;

    animation:
            ${({ $color }) => illuminate($color)}
            ${({ $duration }) => $duration}s
            steps(1, end)
            infinite;

    animation-delay: ${({ $frame, $duration }) =>
            $frame === 0 ? "0s" : `${-(4 - $frame) * ($duration / 4)}s`};

    @media (prefers-reduced-motion: reduce) {
        animation: none;

        stroke: ${({ $frame, $color }) =>
                $frame === 0 ? colors[$color].lit : colors[$color].off};

        filter: ${({ $frame, $color }) =>
                $frame === 0 ? `drop-shadow(0 0 4px ${colors[$color].glow})` : "none"};
    }
`;

// FANTASY COLLEGE FOOTBALL

function FootballShape() {
    return (
        <>
            {/* Football outline */}
            <path d="
                M -17 0
                Q 0 -22 17 0
                Q 0 22 -17 0
                Z
            " />

            {/* Horizontal lace */}
            <path d="M -8 0 H 8" />

            {/* Vertical laces */}
            <path d="M -5 -4 V 4" />
            <path d="M 0 -4 V 4" />
            <path d="M 5 -4 V 4" />
        </>
    );
}

function FootballSign() {
    const positions = [
        { x: 30, y: 80, rotation: -55 },
        { x: 100, y: 35, rotation: -25 },
        { x: 175, y: 20, rotation: 10 },
        { x: 255, y: 35, rotation: 35 },
    ];

    return (
        <>
            {/* Football field */}
            <Tube $color="green">
                <path d="M 10 100 H 290" />

                {[30, 70, 110, 150, 190, 230, 270].map((x) => (
                    <path
                        key={x}
                        d={`M ${x} 100 V 94`}
                    />
                ))}
            </Tube>

            {/* Goalpost */}
            <Tube $color="cyan">
                <path d="
                    M 255 100
                    V 63
                    H 225
                    V 10

                    M 255 63
                    H 285
                    V 10
                " />
            </Tube>

            {/* Football positions */}
            {positions.map((position, index) => (
                <AnimatedTube key={index} $color="gold" $frame={index} $duration={2.4}>
                    <g transform={`
                        translate(${position.x}, ${position.y})
                        rotate(${position.rotation})
                    `}>
                        <FootballShape />
                    </g>
                </AnimatedTube>
            ))}
        </>
    );
}

// Rolls

const DiceDot = styled.circle<{ $lit: boolean }>`
    fill: none;

    stroke: ${({ $lit }) =>
            $lit ? "#fff0f8" : "#503044"};

    stroke-width: 2.5;

    filter: ${({ $lit }) =>
            $lit ? `drop-shadow(0 0 2px #ff279c) drop-shadow(0 0 5px #ff279c)` : "none"};
`;

function RollsSign() {
    const [face, setFace] = useState(0);

    const faces = [
        [3],                 // 1
        [0, 6],              // 2
        [0, 3, 6],           // 3
        [0, 1, 5, 6],        // 4
        [0, 1, 3, 5, 6],     // 5
        [0, 1, 2, 4, 5, 6],  // 6
    ];

    const dots = [
        { x: 130, y: 35 }, // Top left
        { x: 170, y: 35 }, // Top right
        { x: 130, y: 55 }, // Middle left
        { x: 150, y: 55 }, // Center
        { x: 170, y: 55 }, // Middle right
        { x: 130, y: 75 }, // Bottom left
        { x: 170, y: 75 }, // Bottom right
    ];

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const interval = setInterval(() => {
            setFace(previous => (previous + 1) % 6);
        }, 3000 / 6);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            <Tube $color="cyan">
                <rect
                    x="105"
                    y="10"
                    width="90"
                    height="90"
                    rx="12"
                />
            </Tube>

            {dots.map((dot, index) => (
                <DiceDot
                    key={index}
                    cx={dot.x}
                    cy={dot.y}
                    r={5}
                    $lit={faces[face].includes(index)}
                />
            ))}
        </>
    );
}

// PMBL

const BaseballTube = styled.g<{ $lit: boolean }>`
    fill: none;

    stroke: ${({ $lit }) =>
            $lit ? colors.gold.lit : colors.gold.off};

    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;

    filter: none;
`;

function BaseballShape({x, y, lit}: { x: number; y: number; lit: boolean }) {
    const shape = (
        <>
            <circle cx="0" cy="0" r="13" />

            {/* Left Curve */}
            <path d="M -6 -11 Q 4 0 -6 11" />

            {/* Right Curve */}
            <path d="M 6 -11 Q -4 0 6 11" />
        </>
    );

    return (
        <g transform={`translate(${x}, ${y})`}>

            {lit && (
                <>
                    <g fill="none" stroke="#332b13" strokeWidth="9">
                        {shape}
                    </g>

                    <g fill="none" stroke="#59451a" strokeWidth="6">
                        {shape}
                    </g>

                    <g fill="none" stroke="#a88124" strokeWidth="4">
                        {shape}
                    </g>
                </>
            )}

            <BaseballTube $lit={lit}>
                {shape}
            </BaseballTube>

        </g>
    );
}

function BaseballSign() {
    const [frame, setFrame] = useState(0);

    const positions = [
        { x: 25, y: 75 },
        { x: 105, y: 30 },
        { x: 190, y: 30 },
        { x: 272, y: 57 }
    ];

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const interval = setInterval(() => {
            setFrame(previous => (previous + 1) % 4);
        }, 600);

        return () => clearInterval(interval);
    }, []);

    return (
        <>
            {/* Strike zone */}
            <rect
                x="255"
                y="20"
                width="35"
                height="75"
                rx="3"
                fill="none"
                stroke="#16434b"
                strokeWidth="6"
                strokeDasharray="7 5"
            />

            <rect
                x="255"
                y="20"
                width="35"
                height="75"
                rx="3"
                fill="none"
                stroke={colors.cyan.lit}
                strokeWidth="2.5"
                strokeDasharray="7 5"
            />

            {/* Baseballs */}
            {positions.map((position, index) => (
                <BaseballShape key={index} x={position.x} y={position.y} lit={frame === index}/>
            ))}
        </>
    );
}

// Protocol Research

function NetworkSign() {
    return (
        <>
            {/* Top Left */}
            <AnimatedTube $color="pink" $frame={0} $duration={2.4}>
                <path d="M 65 23 H 100 L 135 43" />
            </AnimatedTube>

            {/* Top Right */}
            <AnimatedTube $color="pink" $frame={1} $duration={2.4}>
                <path d="M 235 23 H 200 L 165 43" />
            </AnimatedTube>

            {/* Bottom Right */}
            <AnimatedTube $color="pink" $frame={2} $duration={2.4}>
                <path d="M 235 87 H 200 L 165 67" />
            </AnimatedTube>

            {/* Bottom Left */}
            <AnimatedTube $color="pink" $frame={3} $duration={2.4}>
                <path d="M 65 87 H 100 L 135 67" />
            </AnimatedTube>

            {/* Nodes */}
            <Tube $color="cyan">
                <rect x="20" y="9" width="45" height="28" rx="5"/>
                <rect x="235" y="9" width="45" height="28" rx="5"/>
                <rect x="20" y="73" width="45" height="28" rx="5"/>
                <rect x="235" y="73" width="45" height="28" rx="5"/>
            </Tube>

            {/* Middle */}
            <Tube $color="cyan">
                <circle cx="150" cy="55" r="19" />
            </Tube>
            <Tube $color="gold">
                <path d="M 143 55 H 157 M 150 48 V 62" />
            </Tube>
        </>
    );
}

// DATA ANALYSIS

function DataSign() {
    const bars = [
        { x: 50, height: 25 },
        { x: 100, height: 55 },
        { x: 150, height: 38 },
        { x: 200, height: 70 },
        { x: 250, height: 48 },
    ];

    return (
        <>
            <Tube $color="cyan">
                <path d="M 30 10 V 95 H 285" />
            </Tube>

            {bars.map((bar, index) => (
                <AnimatedTube key={index} $color="gold" $frame={index % 4} $duration={2.4}>
                    <rect x={bar.x} y={95 - bar.height} width="24" height={bar.height} rx="2"/>
                </AnimatedTube>
            ))}
        </>
    );
}

// RESEARCH PAPER

function PaperSign() {
    return (
        <>
            <Tube $color="cyan">
                <path
                    d="
                        M 112 10
                        H 168
                        L 188 30
                        V 100
                        H 112
                        Z

                        M 168 10
                        V 30
                        H 188
                    "
                />
            </Tube>

            {[42, 55, 68, 81].map((y, index) => (
                <AnimatedTube
                    key={index}
                    $color="gold"
                    $frame={index}
                    $duration={2.4}
                >
                    <path d={`M 125 ${y} H ${index === 3 ? 160 : 174}`}
                    />
                </AnimatedTube>
            ))}
        </>
    );
}

// CODE VERIFICATION

function VerificationSign() {
    return (
        <>
            {/* Code window */}
            <Tube $color="cyan">
                <rect x="12" y="20" width="80" height="70" rx="6" />
            </Tube>

            {/* Code bracket symbol */}
            <Tube $color="gold">
                <path d="M 38 41 L 26 55 L 38 69" />
                <path d="M 66 41 L 78 55 L 66 69" />
                <path d="M 58 36 L 46 74" />
            </Tube>

            {/* Arrow */}
            <AnimatedTube $color="pink" $frame={0} $duration={2.4}>
                <path d="M 105 55 H 193" />
                <path d="M 183 45 L 193 55 L 183 65" />
            </AnimatedTube>

            {/* Testing section */}
            <Tube $color="cyan">
                <rect x="208" y="12" width="68" height="86" rx="5" />
            </Tube>

            {/* Checkmarks */}
            {[32, 56, 80].map((y, index) => (
                <AnimatedTube key={index} $color="green" $frame={index + 1} $duration={2.4}>
                    <path d={`M 220 ${y - 1} L 226 ${y + 5} L 237 ${y - 7}`} />
                    <path d={`M 244 ${y} H 264`} />
                </AnimatedTube>
            ))}
        </>
    );
}

// DYNAMIC OBJECT MASKING

function MaskingSign() {
    return (
        <>
            {/* Camera */}
            <Tube $color="cyan">
                <rect x="10" y="37" width="38" height="35" rx="4" />
                <path d="M 48 47 L 65 38 V 71 L 48 62" />
            </Tube>

            {/* Projection */}
            <Tube $color="gold">
                <path d="M 70 25 L 86 15" />
                <path d="M 70 84 L 86 95" />
            </Tube>

            {/* Environment */}
            <Tube $color="cyan">
                <rect x="90" y="10" width="198" height="90" rx="4" />
                <path d="M 90 85 L 132 53 L 165 72 L 222 24 L 288 70" />  {/* Landscape */}
                <path d="M 90 85 H 288" /> {/* Ground */}
            </Tube>

            {/* People */}
            {[147, 204].map((x, index) => (
                <AnimatedTube
                    key={index}
                    $color="pink"
                    $frame={index}
                    $duration={3.2}
                >
                    {/* Head */}
                    <circle cx={x} cy="32" r="7" />

                    {/* Body */}
                    <path d={`M ${x} 39 V 61`} />

                    {/* Arms */}
                    <path d={`M ${x - 14} 48 H ${x + 14}`} />

                    {/* Legs */}
                    <path d={`M ${x} 61 L ${x - 11} 77`} />
                    <path d={`M ${x} 61 L ${x + 11} 77`} />

                    {/* Detection bounding box */}
                    <rect
                        x={x - 20}
                        y="20"
                        width="40"
                        height="64"
                        rx="3"
                        strokeDasharray="4 4"
                    />
                </AnimatedTube>
            ))}

            {/* Check mark */}
            <AnimatedTube $color="green" $frame={3} $duration={3.2}>
                <path d="M 245 42 L 255 52 L 274 30" />
            </AnimatedTube>
        </>
    );
}

// SLAM TRAJECTORY

function TrajectorySign() {
    return (
        <>
            {/* Boundaries */}
            <Tube $color="cyan">
                <path d="M 20 12 H 280 V 98 H 20 Z" />

                {/* Walls */}
                <path d="M 20 35 H 105 V 12" />
                <path d="M 195 12 V 45 H 280" />
                <path d="M 20 75 H 75 V 98" />
                <path d="M 230 98 V 70 H 280" />
            </Tube>

            {/* Pink line */}
            <AnimatedTube $color="pink" $frame={0} $duration={3.2}>
                <path d="
                    M 45 55
                    L 90 30
                    L 135 80
                    L 175 35
                    L 220 75
                    L 255 55
                " />
            </AnimatedTube>

            {/* First green line */}
            <AnimatedTube $color="green" $frame={1} $duration={3.2}>
                <path d="M 45 55 H 100" />
            </AnimatedTube>

            {/* Second green line */}
            <AnimatedTube $color="green" $frame={2} $duration={3.2}>
                <path d="M 100 55 H 175" />
            </AnimatedTube>

            {/* Third green line */}
            <AnimatedTube $color="green" $frame={3} $duration={3.2}>
                <path d="M 175 55 H 255" />
            </AnimatedTube>

            {/* Starting and ending points */}
            <Tube $color="gold">
                <circle cx="45" cy="55" r="5" />
                <circle cx="255" cy="55" r="5" />
            </Tube>
        </>
    );
}

// MAIN COMPONENT

export default function PixelAnimation({ type }: PixelAnimationProps) {
    const signs: Record<PixelAnimationProps["type"], ReactNode> = {
        football: <FootballSign/>,
        rolls: <RollsSign />,
        baseball: <BaseballSign />,
        network: <NetworkSign />,
        data: <DataSign />,
        paper: <PaperSign />,
        verification: <VerificationSign />,
        masking: <MaskingSign />,
        trajectory: <TrajectorySign />,
    };

    return (
        <Container aria-hidden="true">
            <NeonSVG viewBox="0 0 300 110">
                {signs[type]}
            </NeonSVG>
        </Container>
    );
}