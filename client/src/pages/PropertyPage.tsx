import { useQuery } from "@tanstack/react-query";
import { getProperties } from "../services/propertyService";
import { Link } from "react-router";
import { BathIcon, BedDouble } from "lucide-react";

const PropertyPage = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["PropertyList"],
    queryFn: () =>
      getProperties({
        page: 1,
        limit: 6,
        sortBy: "createdAt",
        sortOrder: "desc",
      }),
  });

  const properties = data?.data || [];

  return (
    <main className="bg-slate-50">
      <div className="min-h-screen pt-32 max-w-5xl mx-auto">
        <section className="grid grid-cols-1 sm:px-3 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
          {properties.map((item) => (
            <Link
              to={`/property/${item.id}`}
              key={item.id}
              className="group bg-white"
            >
              <img
                className="rounded-lg w-full group-hover:shadow-xl hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-top"
                src={item.media[0].url}
                alt={item.title}
              />

              {/* specs */}
              <div className="flex mt-2 gap-x-1.5">
                <div className="flex p-2 items-center gap-x-1 justify-center">
                  <BedDouble className="size-4" />
                  <p className="text-xs">{item.specs.bedrooms} bedrooms</p>
                </div>
                <div className="flex p-2 items-center gap-x-1 justify-center">
                  <BathIcon className="size-4" />
                  <p className="text-xs">{item.specs.bathrooms} bathrooms</p>
                </div>
              </div>

              <p className="text-sm font-medium mt-2">{item.title}</p>
              <p className="text-lg font-bold">{item.price}</p>
              <p className="text-xs mt-1 text-zinc-500">
                {item.location.address}, {item.location.city}
              </p>
            </Link>
          ))}
        </section>
      </div>
    </main>
  );
};

export default PropertyPage;
