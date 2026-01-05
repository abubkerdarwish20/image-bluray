"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import api from "@/lib/axios";
import { decodeBlurHash } from "@/lib/blurhash";

interface UnsplashPhoto {
  id: string;
  slug: string;
  urls: {
    raw: string;
    full: string;
    regular: string;
    small: string;
    thumb: string;
  };
  alt_description: string;
  color: string;
  blur_hash: string;
  user: {
    id: string;
    username: string;
    name: string;
    profile_image: {
      small: string;
      medium: string;
      large: string;
    };
  };
  width: number;
  height: number;
  blurDataURL?: string; // Cache for decoded BlurHash
}

interface GallerySectionProps {
  query?: string;
}

export default function GallerySection({ query }: GallerySectionProps) {
  const [photos, setPhotos] = useState<UnsplashPhoto[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const fetchPhotos = useCallback(
    async (pageNum: number) => {
      if (loading) return;
      setLoading(true);
      try {
        const endpoint = query ? "/search/photos" : "/photos";
        const params = {
          page: pageNum,
          per_page: 20,
          ...(query ? { query } : {}),
        };

        const res = await api.get(endpoint, { params });

        // Search API returns { results: [] }, photos API returns []
        const data = query
          ? (res.data as { results: UnsplashPhoto[] }).results
          : (res.data as UnsplashPhoto[]);

        if (data.length === 0) {
          setHasMore(false);
        } else {
          // Process photos to include decoded blurDataURL
          const processedPhotos = data.map((photo: UnsplashPhoto) => ({
            ...photo,
            blurDataURL: decodeBlurHash(photo.blur_hash),
          }));
          setPhotos((prev) =>
            pageNum === 1 ? processedPhotos : [...prev, ...processedPhotos]
          );
        }
      } catch (error) {
        console.error("Error fetching photos:", error);
      } finally {
        setLoading(false);
      }
    },
    [loading, query]
  );

  useEffect(() => {
    setPhotos([]);
    setPage(1);
    setHasMore(true);
    fetchPhotos(1);
  }, [query]);

  return (
    <section className="px-4 md:px-6 lg:px-10 py-10 w-full max-w-[1600px] mx-auto">
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {photos.map((photo, index) => (
          <div
            key={`${photo.id}-${index}`}
            className="relative group rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-800 break-inside-avoid shadow-sm hover:shadow-lg transition-all duration-300"
          >
            <Image
              src={photo.urls.regular}
              alt={photo.alt_description || "Unsplash Photo"}
              width={photo.width}
              height={photo.height}
              className="w-full h-auto block transform group-hover:scale-[1.02] transition-transform duration-500"
              loading="lazy"
              placeholder="blur"
              blurDataURL={photo.blurDataURL}
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-4">
              <div className="flex justify-end gap-2 text-white">
                <button className="size-9 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    favorite
                  </span>
                </button>
                <button className="size-9 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-lg flex items-center justify-center transition-colors">
                  <span className="material-symbols-outlined text-[20px]">
                    add
                  </span>
                </button>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Image
                    src={photo.user.profile_image.small}
                    alt={photo.user.name}
                    width={32}
                    height={32}
                    className="size-8 rounded-full border border-white/30"
                  />
                  <div className="text-white text-sm font-medium drop-shadow-md">
                    <p className="leading-none">{photo.user.name}</p>
                  </div>
                </div>
                <button
                  className="size-9 bg-white/90 hover:bg-white rounded-lg flex items-center justify-center text-gray-600 hover:text-gray-900 transition-colors"
                  title="Download photo"
                >
                  <span className="material-symbols-outlined text-[20px]">
                    download
                  </span>
                </button>
              </div>
            </div>
            {/* Logo overlay matching requested image */}
            <div className="absolute top-4 left-4 opacity-70 group-hover:opacity-100 transition-opacity pointer-events-none">
              <div className="size-6 text-white drop-shadow-md">
                <svg
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M7.5 6.75V0h9v6.75h-9zm9.375 6.25L24 13v11H0V13l7.125-.002V18h9.75v-5z"></path>
                </svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      {hasMore && (
        <div className="mt-12 flex flex-col items-center">
          <button
            onClick={() => {
              fetchPhotos(page + 1);
              setPage((prev) => prev + 1);
            }}
            disabled={loading}
            className="px-8 py-3 rounded-lg border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300 font-bold hover:border-gray-900 dark:hover:border-white hover:text-gray-900 dark:hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow-md active:scale-95"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
                Loading...
              </div>
            ) : (
              "Load more photos"
            )}
          </button>
        </div>
      )}

      {!hasMore && photos.length > 0 && (
        <div className="mt-12 text-center text-gray-500 font-medium">
          You've reached the end of the collection.
        </div>
      )}
    </section>
  );
}
