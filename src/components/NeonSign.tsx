import { styled } from "styled-components";
import { Sign, NeonText, FlickerAnimation } from "./NeonStyles"

const SignContainer = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    padding: 3rem 0;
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