import { NavLink } from "react-router-dom";
import { styled } from "styled-components";

const NavContainer = styled.nav`
    position: fixed;
    top: 1.75rem;
    left: 1.5rem;
    z-index: 1000;

    display: flex;
    align-items: center;
    gap: 0.25rem;

    padding: 0.4rem;
    border: 1px solid rgba(148, 163, 184, 0.18);
    border-radius: 999px;
    background: rgba(10, 15, 25, 0.72);
    box-shadow:
            0 12px 35px rgba(0, 0, 0, 0.28),
            inset 0 1px 0 rgba(255, 255, 255, 0.04);

    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);

    @media (max-width: 600px) {
        top: 1rem;
        left: 50%;
        transform: translateX(-50%);
    }
`;

const NavItem = styled(NavLink)`
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.75rem;
    padding: 0.35rem 1rem;
    border-radius: 999px;

    color: #94a3b8;
    font-size: 0.95rem;
    font-weight: 700;
    text-decoration: none;

    &:hover {
        color: #f8fafc;
        background: rgba(148, 163, 184, 0.1);
    }

    &.active {
        color: #07111c;
        background: #5eead4;
        box-shadow: 0 5px 18px rgba(94, 234, 212, 0.2);
    }

    @media (max-width: 600px) {
        min-height: 2.5rem;
        padding: 0.55rem 0.7rem;
        font-size: 0.8rem;
    }
`;

export default function Nav() {
    return (
        <NavContainer aria-label="Primary navigation">
            <NavItem to="/" end>
                Home
            </NavItem>

            <NavItem to="/projects">
                Projects
            </NavItem>

            <NavItem to="/research">
                Research
            </NavItem>

            <NavItem to="/contact">
                Contact
            </NavItem>
        </NavContainer>
    );
}