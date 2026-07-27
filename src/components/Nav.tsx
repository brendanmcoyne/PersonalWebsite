import { Link } from "react-router-dom";
import { styled } from "styled-components";

const StyledNavContainer = styled.div`
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    z-index: 1000;
    
    @media (max-width: 1000px) {
        position: static;
    }
`;

const StyledNav = styled.nav`
    display: flex;
    align-items: center;
    padding: 6px 15px;
    box-sizing: border-box;
    flex-wrap: nowrap;

    @media (max-width: 1000px) {
        flex-direction: column;
        align-items: center;
        padding: 6px 10px;
        gap: 0; 
    }
`;

const LeftSection = styled.div`
    background-color: white;
    margin-left: 40px;
    margin-top: 40px;
    display: flex;
    align-items: center;
    gap: 5px;
    border-radius: 900px;

    @media (max-width: 1000px) {
        flex-wrap: wrap;
        justify-content: center;
        width: 100%;
        gap: 4px;
    }
`;

const StyledList = styled.ul`
    list-style-type: none;
    display: flex;
    flex-direction: row;
    gap: 3px;
    padding: 0;
    margin: 0;
    flex-wrap: nowrap;
    overflow-x: auto;
    white-space: nowrap;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;

    &::-webkit-scrollbar {
        display: none;
    }

    @media (max-width: 1000px) {
        justify-content: center;
        width: 100%;
    }
`;

const StyledLink = styled.li`
    font-size: 1.1rem;
    padding: 6px 14px;
    text-align: center;

    a {
        color: gray;
        text-decoration: none;
        font-weight: bold;
        height: 100%;
        &:hover {
            color: lightgray;
        }
    }
`;

export default function Nav() {
    return (
        <StyledNavContainer>
            <StyledNav>
                <LeftSection>
                    <StyledList>
                        <StyledLink><Link to="/">Home</Link></StyledLink>
                        <StyledLink><Link to="/Projects">Projects</Link></StyledLink>
                        <StyledLink><Link to="/Contact">Contact</Link></StyledLink>
                    </StyledList>
                </LeftSection>
            </StyledNav>
        </StyledNavContainer>
    );
}

