import GallerySection from "@/components/GallerySection";

interface SearchPageProps {
  params: Promise<{
    query: string;
  }>;
}

export default async function SearchPage({ params }: SearchPageProps) {
  const { query } = await params;
  const decodedQuery = decodeURIComponent(query);

  return (
    <main className="w-full pt-10">
      <div className="px-4 lg:px-10 mb-8">
        <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white capitalize">
          {decodedQuery}
        </h2>
      </div>
      <GallerySection query={decodedQuery} />
    </main>
  );
}
