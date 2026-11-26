import { useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProperties } from "../services/propertyService";

export function Gallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["PropertiesGallery"],
    queryFn: () =>
      getProperties({
        page: 1,
        limit: 6,
        sortBy: "createdAt",
        sortOrder: "desc",
      }),
  });

  const properties = data?.data || [];
  console.log("Gallery properties:", properties);

  useEffect(() => {
    const container = containerRef.current;
    const track = trackRef.current;
    if (!container || !track) return;

    const handleScroll = () => {
      const rect = container.getBoundingClientRect();
      const viewHeight = window.innerHeight;
      const totalHeight = rect.height;
      const scrolled = -rect.top;
      const maxScroll = totalHeight - viewHeight;

      if (maxScroll <= 0) return;

      // Clamped scroll progress (0 to 1)
      const progress = Math.max(0, Math.min(1, scrolled / maxScroll));

      // Calculate limit (total scrollable horizontal width)
      const limit = Math.max(0, track.scrollWidth - window.innerWidth);

      // Apply horizontal transform on the track
      track.style.transform = `translateX(-${progress * limit}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    // Timeout to ensure elements are measured after paint/images loaded
    const timer = setTimeout(handleScroll, 100);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      clearTimeout(timer);
    };
  }, []);

  if (isError) {
    return (
      <div className="py-20 text-center text-red-500 text-2xl">
        Failed to load gallery. Please try again later.
      </div>
    );
  }

  return (
    <>
      {isLoading && (
        <div className="py-20 text-center text-gray-500 text-2xl">
          Loading...
        </div>
      )}
      {!isLoading && properties.length === 0 ? (
        <div className="py-20 text-center text-gray-500 text-2xl">
          Data not found. Please try again later.
        </div>
      ) : (
        <section ref={containerRef} className="relative h-[180vh] w-full">
          {/* Sticky view wrapper */}
          <div className="sticky top-0 h-screen overflow-hidden flex items-center">
            {/* Horizontal scroll track */}
            <div
              ref={trackRef}
              className="flex gap-5 px-4 md:px-16 lg:px-24 xl:px-32 py-16 md:py-20 will-change-transform transition-transform duration-300 ease-out"
            >
              {properties.map((item, index) => (
                <img
                  key={index}
                  src={item.media[0]?.url}
                  alt={`Gallery Image ${index + 1}`}
                  className="w-91 h-114.25 object-cover shrink-0 pointer-events-none"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
