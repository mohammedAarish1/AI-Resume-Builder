import { FileText } from "lucide-react";
import Link from "next/link";

const Header = ({ isHomePage = false }) => {
  const navMenu = [
    { id: "features", menu: "Features", path: "" },
    { id: "howItWorks", menu: "How it Works", path: "" },
    { id: "templates", menu: "Templates", path: "/templates" },
  ];
  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href={"/"} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-linear-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            ResumeAI
          </span>
        </Link>
        {isHomePage && (
          <div className="hidden md:flex items-center gap-8">
            {navMenu.map((item) => (
              <Link
                href={item.path}
                className="text-gray-600 hover:text-gray-900 transition-colors"
              >
                {item.menu}
              </Link>
            ))}
          </div>
        )}

        {/* <Link
          href={"/builder"}
          className="px-6 py-2 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium"
        >
          Get Started
        </Link> */}
      </nav>
    </header>
  );
};

export default Header;
