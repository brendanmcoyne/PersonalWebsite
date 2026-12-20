import { useState } from "react";
import { styled } from "styled-components";
import PixelAnimation from "./PixelAnimation.tsx";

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

const ContactSection = styled.section`
    width: min(900px, calc(100% - 2rem));
    margin: 0 auto;
    padding: 7rem 0;
`;

const ContactCard = styled.div`
    position: relative;
    overflow: hidden;
    padding: clamp(1.5rem, 5vw, 3.5rem);
    border: 1px solid rgba(148, 163, 184, 0.16);
    border-radius: 1.5rem;
    background:
    radial-gradient(circle at top right, rgba(94, 234, 212, 0.1), transparent 18rem),
    rgba(15, 23, 42, 0.55);
    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.25);
    backdrop-filter: blur(18px);
`;

const Header = styled.div`
    max-width: 650px;
    margin: 0 auto 2.5rem;
    text-align: center;
`;

const Eyebrow = styled.p`
    margin: 0 0 0.75rem;
    color: #5eead4;
    font-size: 0.75rem;
    font-weight: 800;
    letter-spacing: 0.18em;
    text-transform: uppercase;
`;

const Title = styled.h1`
    margin: 0;
    color: #f8fafc;
    font-size: clamp(2.25rem, 6vw, 4rem);
    line-height: 1;
    letter-spacing: -0.05em;
`;

const Description = styled.p`
    margin: 1rem auto 0;
    color: #94a3b8;
    font-size: 1rem;
    line-height: 1.7;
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
    color: #cbd5e1;
    font-size: 0.85rem;
    font-weight: 700;
`;

const boxStyle = `
    width: 100%;
    padding: 0.95rem 1rem;
    border: 1px solid rgba(148, 163, 184, 0.22);
    border-radius: 0.8rem;
    box-sizing: border-box;
    background: rgba(2, 6, 23, 0.55);
    color: #f8fafc;
    font: inherit;
    outline: none;
    transition:
        border-color 160ms ease,
        box-shadow 160ms ease,
        background 160ms ease;

    &::placeholder {
        color: #64748b;
    }

    &:hover {
        border-color: rgba(148, 163, 184, 0.4);
    }

    &:focus {
        border-color: #5eead4;
        background: rgba(2, 6, 23, 0.75);
        box-shadow: 0 0 0 3px rgba(94, 234, 212, 0.12);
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
    max-width: 200px;
    gap: 0.55rem;
    min-height: 3.25rem;
    padding: 0.85rem 1.4rem;
    font: inherit;

    border: 2px solid ${({ $color }) => linkColors[$color].lit};
    border-radius: 0.5rem;

    background: transparent;
    color: ${({ $color }) => linkColors[$color].lit};

    font-family: "Chakra Petch", sans-serif;
    font-size: 0.9rem;
    font-weight: 600;
    
    cursor: pointer;
    transition:
        transform 160ms ease,
        background 160ms ease, 
        box-shadow 160ms ease;

    &:focus-visible {
        outline: 2px solid #f8fafc;
        outline-offset: 4px;
    }

    &:disabled {
        cursor: not-allowed;
        opacity: 0.65;
    }
`;

const StatusMessage = styled.p<{ $success?: boolean }>`
    min-height: 1.5rem;
    margin: 1rem 0 0;
    color: ${({ $success }) => ($success ? "#5eead4" : "#fca5a5")};
    font-size: 0.9rem;
    text-align: center;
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
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData,
            });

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
        <ContactSection>
            <PixelAnimation type="paper" />
            <ContactCard>
                <Header>
                    <Eyebrow>Get in touch</Eyebrow>

                    <Title>Let’s build something together.</Title>

                    <Description>
                        Have a project, opportunity, or question in mind? Send me a message
                        and I’ll respond as soon as I can.
                    </Description>
                </Header>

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
                            id="message" name="message"
                            placeholder="Tell me a little about your project or idea..."
                            required
                        />
                    </Field>

                    <div style={{justifyContent: "center"}}>
                        <SubmitButton $color="green" type="submit" disabled={isSubmitting}>
                            {isSubmitting ? "Sending..." : "Send Message"}
                        </SubmitButton>
                    </div>

                </Form>

                <StatusMessage $success={isSuccess} role="status" aria-live="polite">
                    {status}
                </StatusMessage>
            </ContactCard>
        </ContactSection>
    );
}