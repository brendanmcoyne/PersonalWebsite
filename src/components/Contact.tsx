import { useState } from "react";
import { styled } from "styled-components";

const FormFlex = styled.form`
    display: flex;
    flex-direction: column;
    gap: 15px;
    max-width: 500px;
    margin: auto;
`;

const FormButton = styled.button`
    padding: 12px;
    background: #222;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
    &:hover {
        background: #444;
    }
`;

const FormInput = styled.input`
    padding: 12px;
    border-radius: 8px;
    border: 1px solid #888;
    font-size: 16px;
`;

export default function Contact() {
    const [status, setStatus] = useState("");

    async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const formData = new FormData(event.currentTarget);

        formData.append(
            "access_key",
            "93f93da1-1ca5-417b-9a2e-f3f507aad7ba"
        );

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (data.success) {
            setStatus("Message sent successfully!");
            event.currentTarget.reset();
        } else {
            setStatus("Something went wrong.");
        }
    }

    return (
        <section>
            <h2>Contact Me</h2>

            <FormFlex onSubmit={onSubmit}>

                <FormInput
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                />

                <FormInput
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                />

                <FormInput style={{paddingBottom: "60px"}}
                    name="message"
                    placeholder="Message"
                    required
                />

                <FormButton type="submit">
                    Send Message
                </FormButton>

            </FormFlex>

            <p>{status}</p>
        </section>
    );
}