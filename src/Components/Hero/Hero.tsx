import heroimg from "../../assets/heroimg3.png";

const Hero = () => {
    return (
        <section className="min-h-screen bg-[#020817] text-white flex items-center justify-center px-6 mt-5">
            <div className="max-w-7xl mx-auto text-center">
                {/* Greeting */}
                <p className="text-2xl md:text-3xl mb-8 text-gray-200">
                    👋 Hi, I'm Sirish
                </p>

                {/* Main Heading */}
                <h1 className="text-4xl md:text-7xl lg:text-6xl font-extrabold uppercase leading-tight tracking-tight">
                    FULL-STACK DEV FOR MODERN WEB APPS
                </h1>

                {/* Subtitle */}
                <p className="mt-8 text-xl md:text-3xl text-gray-400 max-w-4xl mx-auto">
                    React/Next.js, Tailwind, and clean architectures that convert.
                </p>

                {/* Buttons */}
                <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
                    <a
                        href="#projects"
                        className="bg-gray-200 text-black px-10 py-4 rounded-2xl text-xl font-semibold hover:bg-white transition"
                    >
                        View Projects
                    </a>

                    <a
                        href="#contact"
                        className="border border-gray-300 px-10 py-4 rounded-2xl text-xl font-semibold hover:bg-white hover:text-black transition"
                    >
                        Contact Me
                    </a>
                </div>

                {/* Hero Image */}
                <div className="mt-20">
                    <img
                        src={heroimg}
                        alt="Portfolio Preview"
                        className="w-full rounded-3xl shadow-2xl"
                    />
                </div>
            </div>
        </section>
    );
};

export default Hero;
