import {
    useEffect,
    useRef,
    useState,
} from "react";

import type { ReactNode } from "react";
import styled from "styled-components";

type Direction = "up" | "down" | "left" | "right";

type RevealProps = {
    children: ReactNode;
    direction?: Direction;
    delay?: number;
    distance?: number;
};

const Wrapper = styled.div<{
    $visible: boolean;
    $direction: Direction;
    $delay: number;
    $distance: number;
}>`
    opacity: ${({ $visible }) => ($visible ? 1 : 0)};

    transform: ${({ $visible, $direction, $distance }) => {
        if ($visible) {
            return "translate3d(0, 0, 0)";
        }

        switch ($direction) {
            case "down":
                return `translate3d(0, -${$distance}px, 0)`;

            case "left":
                return `translate3d(${$distance}px, 0, 0)`;

            case "right":
                return `translate3d(-${$distance}px, 0, 0)`;

            case "up":
            default:
                return `translate3d(0, ${$distance}px, 0)`;
        }
    }};

    transition:
            opacity 700ms cubic-bezier(0.22, 1, 0.36, 1),
            transform 700ms cubic-bezier(0.22, 1, 0.36, 1);

    transition-delay: ${({ $delay }) => `${$delay}ms`};

    will-change: opacity, transform;

    @media (prefers-reduced-motion: reduce) {
        opacity: 1;
        transform: none;
        transition: none;
    }
`;

export default function Reveal({
                                   children,
                                   direction = "up",
                                   delay = 0,
                                   distance = 30,
                               }: RevealProps) {
    const elementRef = useRef<HTMLDivElement>(null);

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const [visible, setVisible] = useState(prefersReducedMotion);

    useEffect(() => {
        const element = elementRef.current;

        if (!element || prefersReducedMotion) {
            return;
        }

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            {
                threshold: 0.15,
                rootMargin: "0px 0px -60px 0px",
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
        };
    }, [prefersReducedMotion]);

    return (
        <Wrapper
            ref={elementRef}
            $visible={visible}
            $direction={direction}
            $delay={delay}
            $distance={distance}
        >
            {children}
        </Wrapper>
    );
}