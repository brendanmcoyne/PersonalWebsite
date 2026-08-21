import styled from "styled-components";

const Wrapper = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;

    margin-top: 3rem;
`;

const NeonSign = styled.div`
    display: flex;
    align-items: center;
    justify-content: center;

    gap: 1.5rem;

    padding: 1.25rem 1.8rem;

    border: 2px solid #f5c542;
    border-radius: 16px;

    background: rgba(7, 17, 28, 0.72);

    box-shadow:
            0 0 5px rgba(245, 197, 66, 0.8),
            0 0 15px rgba(245, 197, 66, 0.35),
            0 0 30px rgba(245, 197, 66, 0.12),
            inset 0 0 12px rgba(245, 197, 66, 0.05);
`;

const HandContainer = styled.div`
    position: relative;

    width: 80px;
    height: 90px;

    flex-shrink: 0;
`;

const HandFrame = styled.svg`
    position: absolute;

    top: 50%;
    left: 50%;

    width: 78px;
    height: 88px;

    overflow: visible;

    fill: none;

    stroke: #f5c542;
    stroke-width: 5;
    stroke-linecap: round;
    stroke-linejoin: round;

    filter:
            drop-shadow(0 0 2px #f5c542)
            drop-shadow(0 0 5px rgba(245, 197, 66, 0.85))
            drop-shadow(0 0 10px rgba(245, 197, 66, 0.45));

    transform: translate(-50%, -50%);
`;

const FrameOne = styled(HandFrame)`
    animation: frameOne 1.2s steps(1, end) infinite;

    @keyframes frameOne {
        0%,
        49.999% {
            opacity: 1;
        }

        50%,
        100% {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
        opacity: 1;
    }
`;

const FrameTwo = styled(HandFrame)`
    opacity: 0;

    animation: frameTwo 1.2s steps(1, end) infinite;

    @keyframes frameTwo {
        0%,
        49.999% {
            opacity: 0;
        }

        50%,
        100% {
            opacity: 1;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        display: none;
    }
`;

function HandPoseOne() {
    return (
        <FrameOne viewBox="0 0 100 120" aria-hidden="true">
            <path d="
                M 35 102
                C 27 97, 23 89, 22 80

                L 19 57
                C 18 52, 21 48, 25 48
                C 29 48, 31 51, 32 55
                L 34 67

                L 31 31
                C 31 25, 34 21, 39 21
                C 44 21, 47 25, 47 30
                L 48 59

                L 48 22
                C 48 16, 52 12, 57 12
                C 62 12, 65 16, 65 22
                L 65 59

                L 66 29
                C 66 23, 70 20, 75 21
                C 80 22, 82 26, 81 31
                L 79 63

                L 81 43
                C 82 38, 86 35, 90 36
                C 95 37, 97 41, 96 46
                L 92 73

                C 91 83, 87 92, 80 99
                C 73 106, 66 109, 55 109

                C 47 109, 41 107, 35 102"/>

            <path d="M 12 38 Q 5 47 10 57" />
            <path d="M 5 30 Q -5 46 2 63" />
        </FrameOne>
    );
}

function HandPoseTwo() {
    return (
        <FrameTwo
            viewBox="0 0 100 120"
            aria-hidden="true"
        >
            <g transform="translate(7 1) rotate(8 55 65)">
                {/* Hand outline */}
                <path
                    d="
                        M 35 102

                        C 27 97, 23 89, 22 80

                        L 19 57
                        C 18 52, 21 48, 25 48
                        C 29 48, 31 51, 32 55
                        L 34 67

                        L 31 31
                        C 31 25, 34 21, 39 21
                        C 44 21, 47 25, 47 30
                        L 48 59

                        L 48 22
                        C 48 16, 52 12, 57 12
                        C 62 12, 65 16, 65 22
                        L 65 59

                        L 66 29
                        C 66 23, 70 20, 75 21
                        C 80 22, 82 26, 81 31
                        L 79 63

                        L 81 43
                        C 82 38, 86 35, 90 36
                        C 95 37, 97 41, 96 46
                        L 92 73

                        C 91 83, 87 92, 80 99
                        C 73 106, 66 109, 55 109

                        C 47 109, 41 107, 35 102
                    "
                />
            </g>

            <path d="M 110 30 Q 119 40 114 51" />
            <path d="M 117 22 Q 129 38 122 56" />
        </FrameTwo>
    );
}

export default function PixelSign() {
    return (
        <Wrapper>
            <NeonSign>
                <HandContainer>
                    <HandPoseOne />
                    <HandPoseTwo />
                </HandContainer>
            </NeonSign>
        </Wrapper>
    );
}