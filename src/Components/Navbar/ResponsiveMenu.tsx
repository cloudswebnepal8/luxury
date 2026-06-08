import { navLinks } from "../../Constants/navLinks";

interface ResponsiveMenuProps {
  isOpen: boolean;
}

const ResponsiveMenu = ({ isOpen }: ResponsiveMenuProps) => {
  return (
    <div
      className={`
      md:hidden
      fixed
      left-0
      top-[72px]
      w-full
      bg-black
      text-white
      transition-all
      duration-300
      z-40
      ${
        isOpen
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0"
      }
    `}
    >
      <ul className="flex flex-col items-center py-8 gap-6">
        {navLinks.map((item) => (
          <li key={item.id}>
            <a
              href={item.link}
              className="text-lg hover:text-blue-500 transition"
            >
              {item.name}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ResponsiveMenu;