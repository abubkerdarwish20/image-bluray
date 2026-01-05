import Link from "next/link";
import SearchInput from "./SearchInput";

export default function AppHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-white dark:bg-[#1e2936] border-b border-gray-200 dark:border-gray-800 shadow-sm transition-colors duration-200">
      <div className="px-4 lg:px-10 py-3 flex items-center justify-start gap-4">
        {/* Logo */}
        <Link className="flex items-center gap-3 shrink-0" href="/">
          <div className="size-8 text-black dark:text-white">
            <svg
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M7.5 6.75V0h9v6.75h-9zm9.375 6.25L24 13v11H0V13l7.125-.002V18h9.75v-5z"></path>
            </svg>
          </div>
          <h1 className="hidden md:block text-xl font-bold tracking-tight text-slate-900 dark:text-white">
            Unsplashy
          </h1>
        </Link>

        {/* Search Bar (Desktop) */}
        <div className="flex-1 max-w-2xl mx-4">
          <SearchInput placeholder="Search photos, collections, users..." />
        </div>
      </div>
    </header>
  );
}
