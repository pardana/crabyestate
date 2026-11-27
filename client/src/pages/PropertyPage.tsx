import { useQuery } from "@tanstack/react-query";
import { getProperties } from "../services/propertyService";
import { Link } from "react-router";
import { BathIcon, BedDouble } from "lucide-react";
import { formatRupiah } from "../utils/format";
import ErrorPage from "./ErrorPage";
import Loading from "../components/loading";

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

  if (isLoading) {
    return <Loading />;
  }

  if (isError) {
    return (
      <ErrorPage
        statusCode={500}
        statusTitle="Something went wrong"
        statusDescription="We're sorry, but something went wrong while loading the property list."
      />
    );
  }

  return (
    <main className="bg-slate-50">
      <div className="min-h-screen pt-32 max-w-5xl mx-auto">
        <section className="grid grid-cols-1 sm:px-3 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12">
          {properties.map((item) => (
            <Link
              to={`/property/${item.id}`}
              key={item.id}
              className="group bg-white rounded-lg shadow-sm hover:shadow-xl transition-all duration-300 p-2"
            >
              <img
                className="rounded-lg w-full group-hover:shadow-md hover:-translate-y-0.5 duration-300 transition-all h-72 object-cover object-top"
                src={item.media[0].url}
                alt={item.title}
              />

              {/* specs */}
              <div className="flex mt-2 gap-x-1.5">
                <div className="flex items-center gap-x-1 justify-center">
                  <BedDouble className="size-4" />
                  <p className="text-xs">{item.specs.bedrooms} bedrooms</p>
                </div>
                <div className="flex items-center gap-x-1 justify-center">
                  <BathIcon className="size-4" />
                  <p className="text-xs">{item.specs.bathrooms} bathrooms</p>
                </div>
              </div>

              <p className="text-sm font-medium mt-2">{item.title}</p>
              <p className="text-lg font-bold">{formatRupiah(item.price)}</p>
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
