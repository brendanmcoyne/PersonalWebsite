import styled, { css } from "styled-components";

type PixelAnimationProps = {
    type: "rolls" | "baseball" | "network" | "data" | "paper";
};

const Container = styled.div`
    position: relative;

    width: 100%;
    height: 110px;

    margin-top: 2rem;

    overflow: hidden;

    border-top: 1px solid rgba(245, 197, 66, 0.12);

    @media (prefers-reduced-motion: reduce) {
        * {
            animation: none !important;
        }
    }
`;

const pixel = css`
    image-rendering: pixelated;
`;

const Coin = styled.div`
    ${pixel};

    position: absolute;

    top: 38px;
    left: 50%;

    width: 38px;
    height: 38px;

    background: #f5c542;

    transform: translateX(-50%);

    box-shadow:
        -6px 0 #9a7616,
        6px 0 #d8a928,
        0 -6px #d8a928,
        0 6px #9a7616;

    animation: coinFlip 850ms steps(4, end) infinite;

    &::after {
        content: "$";

        position: absolute;
        inset: 0;

        display: grid;
        place-items: center;

        color: #07111c;

        font-family: monospace;
        font-weight: 900;
    }

    @keyframes coinFlip {
        0% {
            transform: translateX(-50%) scaleX(1) translateY(0);
        }

        25% {
            transform: translateX(-50%) scaleX(0.45) translateY(-14px);
        }

        50% {
            transform: translateX(-50%) scaleX(1) translateY(-20px);
        }

        75% {
            transform: translateX(-50%) scaleX(0.45) translateY(-14px);
        }

        100% {
            transform: translateX(-50%) scaleX(1) translateY(0);
        }
    }
`;

const Baseball = styled.div`
    ${pixel};

    position: absolute;

    top: 42px;
    left: 0;

    width: 30px;
    height: 30px;

    border: 5px solid #f5c542;

    background: transparent;

    animation: throwBall 2.2s steps(10, end) infinite;

    &::before,
    &::after {
        content: "";

        position: absolute;

        width: 4px;
        height: 10px;

        background: #f5c542;
    }

    &::before {
        top: 2px;
        left: 7px;

        transform: rotate(45deg);
    }

    &::after {
        right: 7px;
        bottom: 2px;

        transform: rotate(45deg);
    }

    @keyframes throwBall {
        0% {
            left: 0;
            top: 55px;
            transform: rotate(0);
        }

        25% {
            top: 20px;
        }

        50% {
            top: 35px;
        }

        75% {
            top: 18px;
        }

        100% {
            left: calc(100% - 40px);
            top: 50px;
            transform: rotate(720deg);
        }
    }
`;

const StrikeZone = styled.div`
    position: absolute;

    top: 25px;
    right: 12px;

    width: 48px;
    height: 65px;

    border: 4px dashed rgba(245, 197, 66, 0.6);
`;

const Node = styled.div<{ $left: string; $top: string }>`
    ${pixel};

    position: absolute;

    left: ${({ $left }) => $left};
    top: ${({ $top }) => $top};

    width: 22px;
    height: 22px;

    border: 4px solid #f5c542;

    background: #07111c;
`;

const Packet = styled.div`
    ${pixel};

    position: absolute;

    left: 12%;
    top: 50px;

    width: 10px;
    height: 10px;

    background: #f5c542;

    box-shadow: 0 0 12px rgba(245, 197, 66, 0.5);

    animation: sendPacket 2.5s steps(12, end) infinite;

    @keyframes sendPacket {
        0% {
            left: 12%;
            top: 50px;
        }

        35% {
            left: 48%;
            top: 25px;
        }

        65% {
            left: 48%;
            top: 25px;
        }

        100% {
            left: 85%;
            top: 60px;
        }
    }
`;

const NetworkLine = styled.div`
    position: absolute;

    left: 13%;
    top: 57px;

    width: 73%;
    height: 2px;

    background: rgba(245, 197, 66, 0.25);
`;

//
// DATA ANALYSIS
//

const DataBars = styled.div`
    position: absolute;

    bottom: 14px;
    left: 50%;

    display: flex;
    align-items: flex-end;
    gap: 8px;

    transform: translateX(-50%);
`;

const Bar = styled.div<{ $height: number; $delay: number }>`
    ${pixel};

    width: 13px;
    height: ${({ $height }) => `${$height}px`};

    background: #f5c542;

    transform-origin: bottom;

    animation: dataBar 1.5s steps(5, end) infinite;
    animation-delay: ${({ $delay }) => `${$delay}ms`};

    @keyframes dataBar {
        0%,
        100% {
            transform: scaleY(0.45);
            opacity: 0.65;
        }

        50% {
            transform: scaleY(1);
            opacity: 1;
        }
    }
`;

//
// PAPER / DOCUMENT
//

const Paper = styled.div`
    ${pixel};

    position: absolute;

    top: 18px;
    left: 50%;

    width: 62px;
    height: 75px;

    border: 5px solid #f5c542;

    transform: translateX(-50%);

    &::before {
        content: "";

        position: absolute;

        top: 15px;
        left: 10px;

        width: 35px;
        height: 5px;

        background: #f5c542;

        box-shadow:
            0 13px 0 #f5c542,
            0 26px 0 #f5c542;

        animation: paperText 1.2s steps(3, end) infinite;
    }

    @keyframes paperText {
        0% {
            opacity: 0.3;
        }

        50% {
            opacity: 1;
        }

        100% {
            opacity: 0.3;
        }
    }
`;

export default function PixelAnimation({
                                           type,
                                       }: PixelAnimationProps) {
    return (
        <Container aria-hidden="true">
            {type === "rolls" && <Coin />}

            {type === "baseball" && (
                <>
                    <Baseball />
                    <StrikeZone />
                </>
            )}

            {type === "network" && (
                <>
                    <NetworkLine />

                    <Node $left="10%" $top="45px" />
                    <Node $left="47%" $top="15px" />
                    <Node $left="83%" $top="55px" />

                    <Packet />
                </>
            )}

            {type === "data" && (
                <DataBars>
                    <Bar $height={25} $delay={0} />
                    <Bar $height={55} $delay={120} />
                    <Bar $height={38} $delay={240} />
                    <Bar $height={70} $delay={360} />
                    <Bar $height={48} $delay={480} />
                </DataBars>
            )}

            {type === "paper" && <Paper />}
        </Container>
    );
}