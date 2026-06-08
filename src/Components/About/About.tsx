const About = () => {
    return (
        <section
            id="about"
            className="h-screen items-center justify-center bg-black text-white"
        >
            <div className="max-w-4xl mx-auto ">
                <h1 className="text-center text-4xl font-semibold">ABOUT ME</h1>
                <p className="text-lg mt-4">My focus is on building fast, SEO-friendly websites that help businesses showcase their brand and convert visitors into customers.</p>
                <p className="text-lg text-gray-500 mt-2">I have experience working with a variety of technologies, including React, Next.js, Node.js, and MongoDB. I am always looking for new challenges and opportunities to learn and grow as a developer.</p>
            </div>

            <div className="mt-8 max-w-3xl mx-auto">
                <ul className="space-y-4 text-left text-gray-300">
                    <li className="flex items-start gap-3">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>
                            React + Next.js with the latest App Router and Server Components
                        </span>
                    </li>

                    <li className="flex items-start gap-3">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>
                            Modern state management with React Query and Redux Toolkit
                        </span>
                    </li>

                    <li className="flex items-start gap-3">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>
                            Reusable patterns using custom hooks, context, and
                            performance-focused architecture
                        </span>
                    </li>

                    <li className="flex items-start gap-3">
                        <span className="text-blue-500 mt-1">•</span>
                        <span>
                            Clean styling with Tailwind CSS and component systems like
                            Shadcn/ui
                        </span>
                    </li>
                </ul>
            </div>
            <div className="max-w-4xl mx-auto">
                <p className="text-lg text-gray-500 mt-4">This mix of experience helps me build both powerful and delightful user experiences.</p>
            </div>
        </section>
    );
};

export default About;