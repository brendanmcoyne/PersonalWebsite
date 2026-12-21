import { useState } from "react";
import styled, { keyframes } from "styled-components";
import PixelAnimation from "./PixelAnimation.tsx";
import Reveal from "./Reveal";
import { Sign, NeonText } from "./NeonStyles";

type LinkColor = "cyan" | "pink" | "gold" | "green";

const linkColors = {
    cyan: {
        lit: "#c9faff",
        glow: "#00dfff",
        off: "#24363b",
        duration: 9,
        delay: -3
    },
    pink: {
        lit: "#fff0f8",
        glow: "#ff279c",
        off: "#503044",
        duration: 13,
        delay: -5
    },
    gold: {
        lit: "#fff4bd",
        glow: "#ffc52e",
        off: "#514321",
        duration: 17,
        delay: -8
    },
    green: {
        lit: "#d5ffe2",
        glow: "#20ff69",
        off: "#243c2b",
        duration: 19,
        delay: -6
    },
};

const Page = styled.main`
    position: relative;
    min-height: 100vh;
    overflow: hidden;
    isolation: isolate;

    color: #f8fafc;
    background-color: #080a0f;

    background-size: 80px 40px;
    background-image:
        linear-gradient(rgba(255, 255, 255, 0.025) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.025) 1px, transparent 1px);

    &::before {
        position: absolute;
        inset: 0;

        background: radial-gradient(ellipse at top, transparent, rgba(0, 0, 0, 0.65));

        content: "";
        pointer-events: none;
        z-index: -1;
    }
`;

const ContactSection = styled.section`
    position: relative;
    z-index: 1;

    width: min(900px, calc(100% - 2rem));
    margin: 0 auto;
    padding: 8rem 0 6rem;

    @media (max-width: 700px) {
        padding: 6rem 0 4rem;
    }
`;

const ContactCard = styled.div`
    position: relative;
    isolation: isolate;
    width: 100%;
    box-sizing: border-box;
    overflow: hidden;
    padding: clamp(1.5rem, 5vw, 3.5rem);
    border: 2px solid #d5ffe2;
    border-radius: 0.75rem;

    background: #080a0f;
    box-shadow: inset 0 0 5px #20ff69, inset 0 0 15px #20ff6980, inset 0 0 30px #20ff6930;
`;

const Header = styled.div`
    max-width: 750px;
    margin: 0 auto 4rem;
    text-align: center;
`;

const Title = styled.h2`
    margin: 0;
    color: #c9faff;
    font-family: "Chakra Petch", sans-serif;
    font-size: clamp(1.7rem, 4vw, 2.75rem);
    font-weight: 600;

    line-height: 1.2;
    letter-spacing: 0.025em;
    text-shadow: 0 0 4px #00dfff, 0 0 10px #00dfff80;

    &::after {
        display: block;
        width: 100px;
        height: 2px;
        margin: 1.25rem auto 0;
        background: #c9faff;
        border-radius: 2px;
        box-shadow: 0 0 5px #00dfff, 0 0 10px #00dfff;
        content: "";
    }
`;

const Flicker = ($color: LinkColor) => keyframes`
    0%, 43%, 45%, 47%, 83%, 85%, 100% {
        color: ${linkColors[$color].lit};
        border-color: ${linkColors[$color].lit};

        text-shadow: 0 0 4px ${linkColors[$color].glow}, 0 0 10px ${linkColors[$color].glow};

        box-shadow:
            0 0 5px ${linkColors[$color].glow},
            0 0 14px ${linkColors[$color].glow},
            inset 0 0 5px ${linkColors[$color].glow};
    }

    42%, 44%, 46%, 82%, 84% {
        color: ${linkColors[$color].off};
        border-color: ${linkColors[$color].off};

        text-shadow: none;
        box-shadow: none;
    }
`;

const Description = styled.p`
    max-width: 650px;
    margin: 1.75rem auto 0;
    color: #a8b3c5;
    font-size: 1rem;
    line-height: 1.8;
`;

const Form = styled.form`
    display: grid;
    gap: 1.25rem;
    max-width: 650px;
    margin: 0 auto;
`;

const Row = styled.div`
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.25rem;

    @media (max-width: 650px) {
        grid-template-columns: 1fr;
    }
`;

const Field = styled.div`
    display: grid;
    gap: 0.5rem;
    text-align: left;
`;

const Label = styled.label`
    color: #fff4bd;
    font-family: "Chakra Petch", sans-serif;
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    text-shadow: 0 0 4px #ffc52e, 0 0 10px #ffc52e50;
`;

const boxStyle = `
    width: 100%;
    padding: 0.95rem 1rem;
    box-sizing: border-box;

    border: 1px solid #00dfff60;
    border-radius: 0.5rem;
    background: #080a0f;
    color: #f8fafc;

    font: inherit;
    outline: none;

    box-shadow: inset 0 0 5px #00dfff15;
    transition: border-color 160ms ease, box-shadow 160ms ease, background 160ms ease;

    &::placeholder {
        color: #64748b;
    }

    &:hover {
        border-color: #00dfff;
    }

    &:focus {
        border-color: #c9faff;
        box-shadow: inset 0 0 5px #00dfff50, inset 0 0 15px #00dfff20, 0 0 8px #00dfff50;
    }
`;

const Input = styled.input`
    ${boxStyle}
`;

const TextArea = styled.textarea`
    ${boxStyle};
    min-height: 170px;
    resize: vertical;
`;

const SubmitButton = styled.button<{ $color: LinkColor }>`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 220px;
    min-height: 54px;
    padding: 0.8rem 1.2rem;

    box-sizing: border-box;
    border: 2px solid ${({ $color }) => linkColors[$color].lit};
    border-radius: 0.5rem;
    background: transparent;
    color: ${({ $color }) => linkColors[$color].lit};

    font-family: "Chakra Petch", sans-serif;
    font-size: 0.9rem;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;

    cursor: pointer;

    text-shadow:
        0 0 4px ${({ $color }) => linkColors[$color].glow},
        0 0 10px ${({ $color }) => linkColors[$color].glow};

    box-shadow:
        0 0 5px ${({ $color }) => linkColors[$color].glow},
        0 0 14px ${({ $color }) => linkColors[$color].glow},
        inset 0 0 5px ${({ $color }) => linkColors[$color].glow};

    animation:
        ${({ $color }) => Flicker($color)}
        ${({ $color }) => linkColors[$color].duration}s
        steps(1, end)
        infinite;

    animation-delay:
        ${({ $color }) => linkColors[$color].delay}s;

    &:hover:not(:disabled),
    &:focus-visible {
        background: ${({ $color }) => linkColors[$color].glow}15;

        box-shadow:
            0 0 8px ${({ $color }) => linkColors[$color].glow},
            0 0 22px ${({ $color }) => linkColors[$color].glow},
            inset 0 0 9px ${({ $color }) => linkColors[$color].glow};
    }

    &:focus-visible {
        outline: 2px solid ${({ $color }) => linkColors[$color].lit};
        outline-offset: 5px;
    }

    &:disabled {
        animation: none;
        cursor: not-allowed;
        opacity: 0.65;
    }

    @media (max-width: 500px) {
        width: 100%;
        max-width: 260px;
    }

    @media (prefers-reduced-motion: reduce) {
        animation: none;
    }
`;

const StatusMessage = styled.p<{ $success?: boolean }>`
    min-height: 1.5rem;
    margin: 1rem 0 0;
    color: ${({ $success }) => ($success ? "#5eead4" : "#fca5a5")};
    font-size: 0.9rem;
    text-align: center;
`;

const CardHeader = styled.div`
    max-width: 650px;
    margin: 0 auto 2.5rem;
    text-align: center;
`;

const CardBottom = styled.div`
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 100%;
    margin-top: 1rem;
`;

const SubmitRow = styled.div`
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    margin-top: 1rem;
`;

export default function Contact() {
    const [status, setStatus] = useState("");
    const [isSuccess, setIsSuccess] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const form = event.currentTarget;
        const formData = new FormData(form);

        formData.append("access_key", "93f93da1-1ca5-417b-9a2e-f3f507aad7ba");

        setIsSubmitting(true);
        setStatus("");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {method: "POST", body: formData});

            const data = await response.json();

            if (data.success) {
                setIsSuccess(true);
                setStatus("Message sent successfully. I’ll get back to you soon.");
                form.reset();
            } else {
                setIsSuccess(false);
                setStatus("Something went wrong. Please try again.");
            }
        } catch {
            setIsSuccess(false);
            setStatus("Unable to send your message. Please try again later.");
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <Page>
            <ContactSection>
                <Header>
                    <Sign>
                        <NeonText>Contact</NeonText>
                    </Sign>

                    <Description>
                        Have a project, opportunity, or question in mind? I'd love to hear from you.</Description>
                </Header>

                <Reveal direction="right">
                    <ContactCard>
                        <CardHeader>
                            <Title>Let’s build something together!</Title>
                            <Description>Send me a message and I’ll respond as soon as I can.</Description>
                        </CardHeader>

                        <Form onSubmit={onSubmit}>
                            <Row>
                                <Field>
                                    <Label htmlFor="name">Name</Label>

                                    <Input
                                        id="name"
                                        type="text"
                                        name="name"
                                        placeholder="Your name"
                                        autoComplete="name"
                                        required
                                    />
                                </Field>

                                <Field>
                                    <Label htmlFor="email">Email</Label>

                                    <Input
                                        id="email"
                                        type="email"
                                        name="email"
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                    />
                                </Field>
                            </Row>

                            <Field>
                                <Label htmlFor="subject">Subject</Label>

                                <Input
                                    id="subject"
                                    type="text"
                                    name="subject"
                                    placeholder="What would you like to discuss?"
                                    required
                                />
                            </Field>

                            <Field>
                                <Label htmlFor="message">Message</Label>

                                <TextArea
                                    id="message"
                                    name="message"
                                    placeholder="Tell me a little about your project or idea..."
                                    required
                                />
                            </Field>

                            <CardBottom>
                                <PixelAnimation type="paper" />

                                <SubmitRow>
                                    <SubmitButton $color="green" type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? "Sending..." : "Send Message"}
                                    </SubmitButton>
                                </SubmitRow>
                            </CardBottom>
                        </Form>

                        <StatusMessage $success={isSuccess} role="status" aria-live="polite">
                            {status}
                        </StatusMessage>
                    </ContactCard>
                </Reveal>
            </ContactSection>
        </Page>
    );
}