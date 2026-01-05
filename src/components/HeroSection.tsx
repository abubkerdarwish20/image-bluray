import Link from "next/link";
import SearchInput from "./SearchInput";

export default function HeroSection() {
  const trendingTags = ["flower", "wallpapers", "backgrounds", "happy", "love"];

  return (
    <div className="relative w-full h-[600px] min-h-fit flex items-center justify-center bg-gray-900 overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.5)), url('https://lh3.googleusercontent.com/aida-public/AB6AXuB80NaC-qFuXZQxq6Fmy2eal8Gt7s5mP7O5YqDMb_zXWUiu0bQsUFQhm0Zzt2JHuymWrGhrj-jlROrteRm0RUDjxNxiDCT0Q6LcOmmlWTy2THQpQ55FsVlLyq0NO0OmbO1EWDMNJm0MsLQQpYAoLlumoWz-yGwdhR2xV2lM25EXKV6z9EfN1dhQpKR0UL1g-efPJ6ecj0r2Dky2D9ci83sgMtM-731znUs-LN5HSUK-nWMtJuS4IbQAA3DEN77T2ZDt4vFdD3EObNHV')`,
        }}
      ></div>
      <div className="relative z-10 w-full max-w-4xl px-4 flex flex-col gap-6 text-center md:text-left md:items-start items-center">
        <div className="flex flex-col gap-2">
          <h1 className="text-white text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Unsplashy
          </h1>
          <p className="text-white/90 text-lg md:text-xl font-medium max-w-2xl">
            The internet’s source of freely-usable images.
            <br className="hidden md:inline" />
            Powered by creators everywhere.
          </p>
        </div>
        {/* Big Hero Search */}
        <div className="w-full mt-4">
          <SearchInput
            placeholder="Search high-resolution images"
            inputClassName="p-4 pl-12 text-base border-none shadow-lg focus:ring-2 focus:ring-white bg-white dark:bg-white dark:text-gray-900 dark:placeholder:text-gray-500"
          />
          <div className="mt-3 flex flex-wrap gap-2 text-white/80 text-sm font-medium justify-center md:justify-start">
            <span className="text-white/60">Trending:</span>
            {trendingTags.map((tag, idx) => (
              <Link
                key={tag}
                className="hover:text-white transition-colors"
                href={`/s/${tag}`}
              >
                {tag}
                {idx < trendingTags.length - 1 ? "," : ""}
              </Link>
            ))}
          </div>
        </div>
      </div>
      {/* Photo Credit */}
      <div className="absolute bottom-4 right-4 text-white/70 text-xs font-medium flex flex-col items-end">
        <span>
          Photo by{" "}
          <a className="text-white hover:underline" href="#">
            Patrick Hendry
          </a>
        </span>
        <span className="text-white/50">Read more about the license</span>
      </div>
    </div>
  );
}
