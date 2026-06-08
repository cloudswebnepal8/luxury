import {
    FiGithub,
    FiLinkedin,
    FiMail,
    FiSmartphone,
} from "react-icons/fi";
import logo from "../../assets/logo.jpg";

export default function Footer() {
    return (
        <footer className="w-full bg-[#07142D]">
            <div className="mx-auto flex h-26.5 items-center justify-between px-8 md:px-16 lg:px-20">
                {/* Left Section */}
                <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#050D1F]">
                        <img
                            src={logo}
                            alt="Logo"
                            className="h-8 w-8 object-contain"
                        />
                    </div>

                    <span className="text-2xl font-bold tracking-wider text-white">
                        SIRISH
                    </span>
                </div>

                {/* Center Section */}
                <div className="flex items-center gap-8 text-gray-400">
                    <a
                        href="https://github.com/lombre"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-white"
                    >
                        <FiGithub size={20} />
                    </a>

                    <a
                        href="https://linkedin.com/lombre"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-white"
                    >
                        <FiLinkedin size={20} />
                    </a>

                    <a
                        href="herewegoagain@outlook.com"
                        className="transition-colors hover:text-white"
                    >
                        <FiMail size={20} />
                    </a>

                    <a
                        href="tel:+977981111111"
                        className="transition-colors hover:text-white"
                    >
                        <FiSmartphone size={20} />
                    </a>
                </div>

                {/* Right Section */}
                <div className="text-sm text-gray-400">
                    © 2025 Sirish Gour
                </div>
            </div>
        </footer>
    );
}