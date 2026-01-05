export default function AppFooter() {
  return (
    <footer className="mt-10 py-8 bg-white dark:bg-[#1e2936] border-t border-gray-200 dark:border-gray-800">
      <div className="px-4 lg:px-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2 text-slate-900 dark:text-white">
          <svg
            className="size-6"
            fill="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M7.5 6.75V0h9v6.75h-9zm9.375 6.25L24 13v11H0V13l7.125-.002V18h9.75v-5z"></path>
          </svg>
          <span className="text-sm font-bold">Unsplashy</span>
        </div>
        <div className="text-sm text-gray-500 dark:text-gray-400">
          <p>Make something awesome.</p>
        </div>
      </div>
    </footer>
  );
}
