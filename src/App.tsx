import { useState } from "react";
import { styled } from "styled-components";
import {createBrowserRouter, Route, RouterProvider, Routes,} from "react-router-dom";

import Nav from "./components/Nav";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const Background = styled.div`
    min-height: 100vh;
`;

function Root() {
    const [count, setCount] = useState(0);

    return (
        <Background>
            <Nav />
            <Routes>
                <Route
                    path="/"
                    element={
                        <>
                            <section id="center">
                                <div>
                                    <h1>Get started</h1>

                                    <p>
                                        Edit <code>src/App.tsx</code> and save to test{" "}
                                        <code>HMR</code>
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    className="counter"
                                    onClick={() =>
                                        setCount((currentCount) => currentCount + 1)
                                    }
                                >
                                    Count is {count}
                                </button>
                            </section>

                            <div className="ticks" />

                            <section id="next-steps">
                                <div id="docs">
                                    <h2>Documentation</h2>
                                    <p>Your questions, answered</p>
                                </div>

                                <div id="social">
                                    <h2>Connect with us</h2>
                                    <p>Join the Vite community</p>
                                </div>
                            </section>

                            <div className="ticks" />
                            <section id="spacer" />
                        </>
                    }
                />

                <Route path="/projects" element={<Projects />} />
                <Route path="/contact" element={<Contact />} />
            </Routes>
        </Background>
    );
}

const router = createBrowserRouter([{path: "*", Component: Root,},]);

export default function App() {
    return <RouterProvider router={router} />;
}