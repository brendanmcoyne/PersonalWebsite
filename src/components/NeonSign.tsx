import { styled, keyframes } from "styled-components";

const borderIgnition = keyframes`
    0%, 20%, 38% {
        border-color: #24363b;
        box-shadow: none;
    }

    30%, 48% {
        border-color: #c9faff;

        box-shadow: 
                0 0 5px #00dfff, 
                inset 0 0 10px #00dfff, 
                inset 0 0 30px #00dfff88;
    }

    60%, 100% {
        border-color: #c9faff;

        box-shadow: 
                0 0 4px #ffffff, 
                0 0 10px #00dfff, 
                0 0 20px #00dfff55,
                inset 0 0 8px #00dfff, 
                inset 0 0 20px #00dfff, 
                inset 0 0 45px #00dfff88, 
                inset 0 0 80px #00dfff33;
    }
`;

const textIgnition = keyframes`
    0%, 42%, 58% {
        color: #382430;
        text-shadow: none;
    }

    51%, 67% {
        color: #ffe0f3;
        text-shadow:
            0 0 8px #ff279c,
            0 0 30px #ff279c;
    }

    80%, 100% {
        color: #fff0f8;
        text-shadow:
            0 0 3px #ffffff,
            0 0 8px #ff279c,
            0 0 18px #ff279c,
            0 0 35px #ff279c,
            0 0 60px #ff279c77;
    }
`;

const flicker = keyframes`
    0%, 39%, 42%, 45%, 49%, 78%, 81%, 100% {
        color: #fff0f8;

        text-shadow:
            0 0 2px #ffffff,
            0 0 5px #ff279c,
            0 0 12px #ff279c,
            0 0 25px #ff279c,
            0 0 45px #ff279c77;
    }

    40%, 44%, 47%, 79% {
        color: #382430;
        text-shadow: none;
    }
`;

const SignContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 3rem 0;
`;

const Sign = styled.div`
    position: relative;
    box-sizing: border-box;
    width: 100%;
    max-width: 950px;

    padding: 3rem 2rem;

    border: 5px solid #c9faff;
    border-radius: 20px;

    background: #08090c;

    box-shadow:
            0 0 4px #ffffff,
            0 0 10px #00dfff,         //outer glow
            0 0 20px #00dfff55,       //outer glow
            inset 0 0 8px #00dfff,    //inner glow
            inset 0 0 20px #00dfff,   //inner glow
            inset 0 0 45px #00dfff88, //soft inner glow
            inset 0 0 80px #00dfff33; //faint glow

    animation: ${borderIgnition} 1.4s linear both;

    @media (max-width: 600px) {
        padding: 2rem 0.75rem;
        border-width: 3px;
        border-radius: 15px;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const NeonText = styled.h1`
    margin: 0;

    font-family: "Chakra Petch", sans-serif;
    font-size: clamp(2rem, 8vw, 6rem);
    font-weight: 400;
    letter-spacing: 0.04em;
    line-height: 1.4;
    text-align: center;

    color: #fff0f8;

    text-shadow:
            0 0 2px #ffffff,
            0 0 5px #ff279c,    //glow
            0 0 12px #ff279c,   //glow
            0 0 25px #ff279c,   //glow
            0 0 45px #ff279c77; //powered off color

    animation: ${textIgnition} 2.3s linear both;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const FlickerAnimation = styled.span`
    display: inline-block;

    animation: ${flicker}
        12s steps(1) 2.3s infinite;

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

export default function NeonSign() {
    return (
        <SignContainer>
            <Sign>
                <NeonText>
                    Hi<FlickerAnimation>!</FlickerAnimation>
                    {" I'm Brendan"}
                </NeonText>
            </Sign>
        </SignContainer>
    );
}