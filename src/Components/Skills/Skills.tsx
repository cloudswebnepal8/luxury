import {
  FaCode,
  FaPalette,
  FaDatabase,
} from "react-icons/fa";

import { HiOutlineSquares2X2 } from "react-icons/hi2";

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-[#020817] text-white py-24 px-6"
    >
      <div className="max-w-7xl mx-auto border border-slate-800 rounded-[30px] p-12 md:p-20">
        {/* Heading */}
        <h2 className="text-center text-5xl md:text-6xl font-bold uppercase tracking-wider mb-20">
          Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 text-center">
          
          {/* Frontend */}
          <div>
            <FaCode className="mx-auto text-5xl text-gray-300 mb-8" />

            <h3 className="text-3xl font-bold mb-6">
              Frontend
            </h3>

            <ul className="space-y-3 text-gray-400 text-xl">
              <li>React + Next.js</li>
              <li>App Router / Server Components</li>
              <li>React Query, Redux Toolkit</li>
              <li>Custom Hooks & Context</li>
            </ul>
          </div>

          {/* Styling */}
          <div>
            <FaPalette className="mx-auto text-5xl text-gray-300 mb-8" />

            <h3 className="text-3xl font-bold mb-6">
              Styling
            </h3>

            <ul className="space-y-3 text-gray-400 text-xl">
              <li>Tailwind CSS v4</li>
              <li>Shadcn/ui</li>
              <li>Responsive & Accessible UI</li>
              <li>Design Systems</li>
            </ul>
          </div>

          {/* Backend */}
          <div>
            <FaDatabase className="mx-auto text-5xl text-gray-300 mb-8" />

            <h3 className="text-3xl font-bold mb-6">
              Backend
            </h3>

            <ul className="space-y-3 text-gray-400 text-xl">
              <li>Node.js + Express</li>
              <li>REST APIs</li>
              <li>Authentication (JWT/NextAuth)</li>
              <li>Database (SQL, MongoDB, Supabase)</li>
            </ul>
          </div>

          {/* Workflow */}
          <div>
            <HiOutlineSquares2X2 className="mx-auto text-5xl text-gray-300 mb-8" />

            <h3 className="text-3xl font-bold mb-6">
              Workflow
            </h3>

            <ul className="space-y-3 text-gray-400 text-xl">
              <li>Git + GitHub</li>
              <li>Agile / Scrum</li>
              <li>CI/CD (Vercel, Netlify)</li>
              <li>Testing & Debugging</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;