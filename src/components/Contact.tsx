// Contact.tsx

import { useState } from "react";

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

            <form onSubmit={onSubmit}>

                <input
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    required
                />

                <textarea
                    name="message"
                    placeholder="Message"
                    rows={6}
                    required
                />

                <button type="submit">
                    Send Message
                </button>

            </form>

            <p>{status}</p>
        </section>
    );
}