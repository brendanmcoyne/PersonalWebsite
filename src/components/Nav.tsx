import { NavLink } from "react-router-dom";
import { styled, keyframes } from "styled-components";
import { useState } from "react";

const navFlicker = keyframes`
    0%, 35.5%, 37.5%, 39.5%, 76.5%, 100% {
        color: #fff0f8;

        text-shadow:
            0 0 2px #ffffff,
            0 0 5px #ff279c,
            0 0 10px #ff279c,
            0 0 20px #ff279c;
    }

    35%, 37%, 39%, 76% {
        color: #382430;
        text-shadow: none;
    }
`;

const NavContainer = styled.nav`
    position: fixed;
    top: 1.75rem;
    left: 1.5rem;
    z-index: 1000;

    display: flex;
    align-items: center;

    box-sizing: border-box;
    max-width: calc(100% - 3rem);
    padding: 0.4rem;

    border: 2px solid #c9faff;
    border-radius: 12px;

    background: rgba(8, 9, 12, 0.95);

    box-shadow:
            0 0 4px #ffffff,
            0 0 8px #00dfff,
            0 0 15px #00dfff44,
            inset 0 0 8px #00dfff88,
            inset 0 0 20px #00dfff44;

    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);

    @media (max-width: 600px) {
        top: 1rem;
        left: 50%;
        transform: translateX(-50%);
        max-width: calc(100% - 2rem);
    }
`;

const NavLinks = styled.div<{ $isOpen: boolean }>`
    display: flex;
    align-items: center;
    gap: 0.25rem;

    max-width: ${({ $isOpen }) =>
            $isOpen ? "600px" : "0"};

    opacity: ${({ $isOpen }) =>
            $isOpen ? 1 : 0};

    visibility: ${({ $isOpen }) =>
            $isOpen ? "visible" : "hidden"};

    overflow: hidden;

    transition:
            max-width 400ms ease,
            opacity 250ms ease,
            visibility 400ms;

    @media (max-width: 600px) {
        gap: 0;
    }

    @media (prefers-reduced-motion: reduce) {
        transition: none;
    }
`;

const NavItem = styled(NavLink)`
    position: relative;

    display: inline-flex;
    align-items: center;
    justify-content: center;

    min-height: 2.75rem;
    padding: 0.35rem 1rem;

    border-radius: 6px;

    font-family: "Chakra Petch", sans-serif;
    font-size: 1.05rem;
    font-weight: 500;
    letter-spacing: 0.04em;

    color: #94a3b8;
    text-decoration: none;
    white-space: nowrap;

    transition:
        color 200ms ease,
        text-shadow 200ms ease;

    &:hover,
    &.active {
        color: #fff0f8;

        text-shadow:
                0 0 2px #ffffff,
                0 0 5px #ff279c,
                0 0 10px #ff279c,
                0 0 20px #ff279c;
    }

    &.active {
        animation: ${navFlicker} 16s steps(1) infinite;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
        transition: none;
    }

    &:focus-visible {
        outline: 1px solid #c9faff;
        outline-offset: -2px;
    }

    @media (max-width: 600px) {
        min-height: 2.5rem;
        padding: 0.35rem 0.5rem;
        font-size: 0.8rem;
        letter-spacing: 0;
    }
`;

const MenuButton = styled.button<{ $isOpen: boolean }>`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;

    flex-shrink: 0;

    width: 2.75rem;
    height: 2.75rem;

    padding: 0;
    border: none;
    border-radius: 6px;

    background: transparent;
    cursor: pointer;

    span {
        display: block;
        width: 22px;
        height: 2px;

        border-radius: 2px;
        background: #c9faff;

        box-shadow:
            0 0 4px #ffffff,
            0 0 8px #00dfff,
            0 0 15px #00dfff;

        transition:
            transform 300ms ease,
            opacity 200ms ease,
            box-shadow 200ms ease;
    }

    span:nth-child(1) {
        transform: ${({ $isOpen }) =>
    $isOpen
        ? "translateY(7px) rotate(45deg)"
        : "none"};
    }

    span:nth-child(2) {
        opacity: ${({ $isOpen }) =>
    $isOpen ? 0 : 1};
    }

    span:nth-child(3) {
        transform: ${({ $isOpen }) =>
    $isOpen
        ? "translateY(-7px) rotate(-45deg)"
        : "none"};
    }

    &:hover span {
        box-shadow:
            0 0 5px #ffffff,
            0 0 12px #00dfff,
            0 0 25px #00dfff;
    }

    &:focus-visible {
        outline: 1px solid #c9faff;
    }

    @media (prefers-reduced-motion: reduce) {
        span {
            transition: none;
        }
    }
`;

export default function Nav() {
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => {
        setIsOpen(false);
    };

    return (
        <NavContainer aria-label="Primary navigation">
            <MenuButton
                type="button"
                $isOpen={isOpen}
                onClick={() => setIsOpen(!isOpen)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                aria-controls="primary-nav-links"
            >
                <span />
                <span />
                <span />
            </MenuButton>

            <NavLinks
                id="primary-nav-links"
                $isOpen={isOpen}
            >
                <NavItem to="/" end onClick={closeMenu}>
                    Home
                </NavItem>

                <NavItem to="/projects" onClick={closeMenu}>
                    Projects
                </NavItem>

                <NavItem to="/research" onClick={closeMenu}>
                    Research
                </NavItem>

                <NavItem to="/contact" onClick={closeMenu}>
                    Contact
                </NavItem>
            </NavLinks>
        </NavContainer>
    );
}