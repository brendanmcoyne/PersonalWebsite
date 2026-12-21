import styled from "styled-components";
import type { ReactNode } from "react";

type LanguageLogoProps = {
    language: string;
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

const Container = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.65rem;
    width: 80px;
`;

const NeonSVG = styled.svg`
    width: 55px;
    height: 55px;
    overflow: visible;
`;

const Tube = styled.g<{ $color: TubeColor }>`
    stroke: ${({ $color }) => colors[$color].lit};
    stroke-width: 2.5;
    stroke-linecap: round;
    stroke-linejoin: round;

    fill: none;

    filter:
            drop-shadow(0 0 2px ${({ $color }) => colors[$color].glow})
            drop-shadow(0 0 5px ${({ $color }) => colors[$color].glow});
`;

const LanguageName = styled.span<{ $color: TubeColor }>`
    color: ${({ $color }) => colors[$color].lit};
    text-shadow: 0 0 4px ${({ $color }) => colors[$color].glow};
    
    font-family: "Chakra Petch", sans-serif;
    font-size: 0.75rem;
    font-weight: 600;
`;

// HTML

function HTMLSign() {
    return (
        <Tube $color="pink">
            {/* Shield */}
            <path d="
                M 8 5
                H 62
                L 57 56
                L 35 65
                L 13 56
                Z
            " />

            {/* Number 5 */}
            <path d="
                M 48 19
                H 23
                L 24 32
                H 46
                L 44 46
                L 35 50
                L 25 46
                L 24 40
            " />
        </Tube>
    );
}

// TYPESCRIPT

function TypeScriptSign() {
    return (
        <Tube $color="cyan">
            <rect
                x="5"
                y="5"
                width="60"
                height="60"
                rx="5"
            />

            {/* T */}
            <path d="M 14 30 H 36" />
            <path d="M 25 30 V 55" />

            {/* S */}
            <path d="
                M 56 32
                C 40 23 34 39 47 42
                C 64 47 55 62 40 53
            " />
        </Tube>
    );
}

// CSS

function CSSSign() {
    return (
        <Tube $color="cyan">
            {/* Shield */}
            <path d="
                M 8 5
                H 62
                L 57 56
                L 35 65
                L 13 56
                Z
            " />

            {/* 3 */}
            <path d="
                M 23 19
                H 48
                L 46 32
                H 29
            " />

            <path d="
                M 46 32
                L 44 46
                L 35 50
                L 25 46
                L 24 40
            " />
        </Tube>
    );
}

// JAVASCRIPT

function JavaScriptSign() {
    return (
        <Tube $color="gold">
            <rect
                x="5"
                y="5"
                width="60"
                height="60"
                rx="5"
            />

            {/* J */}
            <path d="
                M 31 28
                V 47
                Q 31 61 17 53
            " />

            {/* S */}
            <path d="
                M 56 32
                C 40 23 34 39 47 42
                C 64 47 55 62 40 53
            " />
        </Tube>
    );
}

// JAVA

function JavaSign() {
    return (
        <>
            {/* Rising steam */}
            <Tube $color="pink">
                <path d="
                    M 34 29
                    C 15 17 47 14 34 3
                " />

                <path d="
                    M 43 28
                    C 31 20 54 15 47 9
                " />
            </Tube>

            <Tube $color="gold">
                {/* Coffee cup */}
                <ellipse
                    cx="31"
                    cy="36"
                    rx="20"
                    ry="6"
                />

                <path d="
                    M 11 36
                    L 16 53
                    Q 31 64 46 53
                    L 51 36
                " />

                {/* Handle */}
                <path d="
                    M 51 39
                    C 67 33 67 53 47 53
                " />

                {/* Saucer */}
                <path d="
                    M 5 58
                    Q 35 73 65 58
                " />
            </Tube>
        </>
    );
}

// SQL

function SQLSign() {
    return (
        <Tube $color="pink">
            {/* Top */}
            <ellipse
                cx="35"
                cy="15"
                rx="27"
                ry="10"
            />

            {/* Outer database shape */}
            <path d="
                M 8 15
                V 55
                A 27 10 0 0 0 62 55
                V 15
            " />

            {/* Database layers */}
            <path d="
                M 8 28
                A 27 10 0 0 0 62 28
            " />

            <path d="
                M 8 42
                A 27 10 0 0 0 62 42
            " />
        </Tube>
    );
}

// C#

function CSharpSign() {
    return (
        <Tube $color="green">
            {/* Hexagon */}
            <path d="
                M 35 4
                L 62 19
                V 51
                L 35 66
                L 8 51
                V 19
                Z
            " />

            {/* C */}
            <path d="
                M 36 24
                C 12 11 12 59 36 46
            " />

            {/* Hash */}
            <path d="M 45 26 L 41 44" />
            <path d="M 53 26 L 49 44" />

            <path d="M 39 32 H 56" />
            <path d="M 37 39 H 54" />
        </Tube>
    );
}

// PYTHON

function PythonSign() {
    return (
        <>
            {/* Upper snake */}
            <Tube $color="cyan">
                <path d="
                    M 18 24
                    V 14
                    Q 18 5 29 5
                    H 42
                    Q 53 5 53 16
                    V 30
                    Q 53 37 44 37
                    H 25
                    Q 17 37 17 45
                    H 12
                    Q 5 45 5 35
                    V 29
                    Q 5 19 15 19
                    H 35
                " />

                <circle cx="28" cy="13" r="2" />
            </Tube>

            {/* Lower snake */}
            <Tube $color="gold">
                <path d="
                    M 52 46
                    V 56
                    Q 52 65 41 65
                    H 28
                    Q 17 65 17 54
                    V 40
                    Q 17 33 26 33
                    H 45
                    Q 53 33 53 25
                    H 58
                    Q 65 25 65 35
                    V 41
                    Q 65 51 55 51
                    H 35
                " />

                <circle cx="42" cy="57" r="2" />
            </Tube>
        </>
    );
}

// REACT

// REACT

function ReactSign() {
    return (
        <Tube $color="cyan">
            {/* Horizontal orbit */}
            <ellipse
                cx="35"
                cy="35"
                rx="30"
                ry="11"
            />

            {/* Diagonal orbits */}
            <ellipse
                cx="35"
                cy="35"
                rx="30"
                ry="11"
                transform="rotate(60 35 35)"
            />

            <ellipse
                cx="35"
                cy="35"
                rx="30"
                ry="11"
                transform="rotate(120 35 35)"
            />

            {/* Center */}
            <circle cx="35" cy="35" r="3" />
        </Tube>
    );
}
export default function LanguageLogo({language}: LanguageLogoProps) {

    const signs: Record<string, {sign: ReactNode; color: TubeColor; name: string}> = {
        typescript: {
            sign: <TypeScriptSign />,
            color: "cyan",
            name: "TypeScript",
        },
        javascript: {
            sign: <JavaScriptSign />,
            color: "gold",
            name: "JavaScript",
        },
        sql: {
            sign: <SQLSign />,
            color: "pink",
            name: "SQL",
        },
        python: {
            sign: <PythonSign />,
            color: "cyan",
            name: "Python",
        },
        react: {
            sign: <ReactSign />,
            color: "cyan",
            name: "React",
        },
        java: {
            sign: <JavaSign />,
            color: "gold",
            name: "Java",
        },
        "c#": {
            sign: <CSharpSign />,
            color: "green",
            name: "C#",
        },
        css: {
            sign: <CSSSign />,
            color: "cyan",
            name: "CSS",
        },
        html: {
            sign: <HTMLSign />,
            color: "pink",
            name: "HTML",
        },
    };

    const logo = signs[language.trim().toLowerCase()];

    if (!logo) {
        return (
            <LanguageName $color="cyan">
                {language}
            </LanguageName>
        );
    }

    return (
        <Container>
            <NeonSVG viewBox="0 0 70 70" aria-hidden="true">
                {logo.sign}
            </NeonSVG>

            <LanguageName $color={logo.color}>
                {logo.name}
            </LanguageName>
        </Container>
    );
}