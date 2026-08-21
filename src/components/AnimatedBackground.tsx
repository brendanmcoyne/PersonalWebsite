import styled from "styled-components";

const BackgroundLayer = styled.div`
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    overflow: hidden;
    background: #07111c;

    &::before {
        content: "";
        position: absolute;
        inset: -20%;
        background:
                radial-gradient(
                        circle at 20% 20%,
                        rgba(94, 234, 212, 0.28),
                        transparent 38%
                ),
                radial-gradient(
                        circle at 80% 30%,
                        rgba(59, 130, 246, 0.25),
                        transparent 40%
                ),
                radial-gradient(
                        circle at 60% 80%,
                        rgba(139, 92, 246, 0.2),
                        transparent 42%
                ),
                radial-gradient(
                        circle at 20% 75%,
                        rgba(245, 197, 66, 0.12),
                        transparent 35%
                );

        filter: blur(80px);
        animation: backgroundColors 22s ease-in-out infinite;
        will-change: transform, filter;
    }

    &::after {
        content: "";
        position: absolute;
        inset: 0;
        background: rgba(7, 11, 18, 0.32);
        pointer-events: none;
    }

    @keyframes backgroundColors {
        0% {
            transform:
                    translate3d(-4%, -3%, 0)
                    scale(1);

            filter:
                    blur(80px)
                    hue-rotate(0deg)
                    saturate(1);
        }

        20% {
            transform:
                    translate3d(4%, 2%, 0)
                    scale(1.08);

            filter:
                    blur(90px)
                    hue-rotate(25deg)
                    saturate(1.15);
        }

        40% {
            transform:
                    translate3d(-2%, 7%, 0)
                    scale(1.12);

            filter:
                    blur(85px)
                    hue-rotate(65deg)
                    saturate(1.2);
        }

        60% {
            transform:
                    translate3d(6%, -1%, 0)
                    scale(1.05);

            filter:
                    blur(95px)
                    hue-rotate(110deg)
                    saturate(1.1);
        }

        80% {
            transform:
                    translate3d(-5%, 3%, 0)
                    scale(1.1);

            filter:
                    blur(85px)
                    hue-rotate(45deg)
                    saturate(1.15);
        }

        100% {
            transform:
                    translate3d(-4%, -3%, 0)
                    scale(1);

            filter:
                    blur(80px)
                    hue-rotate(0deg)
                    saturate(1);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        &::before {
            animation: none;
        }
    }
`;

export default function AnimatedBackground() {
    return <BackgroundLayer aria-hidden="true" />;
}