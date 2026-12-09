import { useQuery } from "@tanstack/react-query";
import { getProperties } from "../services/propertyService";
import { Link } from "react-router";
import {
  ArrowLeftCircle,
  ArrowRightCircle,
  BathIcon,
  BedDouble,
} from "lucide-react";
import { formatRupiah } from "../utils/format";
import ErrorPage from "./ErrorPage";
import Loading from "../components/loading";
import { useState } from "react";

const PropertyPage = () => {
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(6);
  const [search, setSearch] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [listingType, setListingType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState("createdAt");

  const { data, isLoading, isError } = useQuery({
    queryKey: [
      "PropertyList",
      {
        page,
        limit,
        search,
        propertyType,
        listingType,
        minPrice,
        maxPrice,
        sortBy,
      },
    ],
    queryFn: () =>
      getProperties({
        page,
        limit,
        status: "ACTIVE",
        search: search || undefined,
        property_type: propertyType || undefined,
        listing_type: listingType || undefined,
        minPrice: minPrice ? Number(minPrice) : undefined,
        maxPrice: maxPrice ? Number(maxPrice) : undefined,
        sortBy: sortBy || undefined,
      }),
  });

  const properties = data?.data || [];
  const pagination = data?.pagination;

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
        {/* FILTER dan SEARCH */}
        <div className="mb-4 rounded-lg sm:px-4 bg-white p-5 shadow-sm">
          <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">
            <div className="w-full sm:col-span-1 md:col-span-2">
              <label className="text-black/70" htmlFor="name">
                Search
              </label>
              <input
                className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                type="text"
                placeholder="Search by title"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="w-full col-span-1">
              <label className="text-black/70" htmlFor="name">
                Property Type
              </label>
              <select
                className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                onChange={(e) => {
                  setPropertyType(e.target.value);
                  setPage(1);
                }}
                value={propertyType}
              >
                <option value="">All</option>
                <option value="HOUSE">House</option>
                <option value="APARTMENT">Apartment</option>
                <option value="SHOPHOUSE">Shop House</option>
              </select>
            </div>

            <div className="w-full col-span-1">
              <label className="text-black/70" htmlFor="name">
                Listing Type
              </label>
              <select
                className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                onChange={(e) => {
                  setListingType(e.target.value);
                  setPage(1);
                }}
                value={listingType}
              >
                <option value="">All</option>
                <option value="SELL">For Sale</option>
                <option value="RENT">For Rent</option>
              </select>
            </div>

            <div className="w-full col-span-1">
              <label className="text-black/70" htmlFor="name">
                Min Price
              </label>
              <input
                className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                type="number"
                placeholder="Search by Min Price"
                value={minPrice}
                onChange={(e) => {
                  setMinPrice(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="w-full col-span-1">
              <label className="text-black/70" htmlFor="name">
                Max Price
              </label>
              <input
                className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                type="number"
                placeholder="Search by Max Price"
                value={maxPrice}
                onChange={(e) => {
                  setMaxPrice(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="w-full col-span-1">
              <label className="text-black/70" htmlFor="name">
                Limit Data
              </label>
              <select
                className="h-12 p-2 mt-2 w-full border border-gray-500/30 rounded outline-none focus:border-indigo-300"
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
                value={limit}
              >
                <option value="3">3 Properties</option>
                <option value="6">6 Properties</option>
                <option value="12">12 Properties</option>
                <option value="24">24 Properties</option>
                <option value="48">48 Properties</option>
                <option value="96">96 Properties</option>
              </select>
            </div>
          </div>
        </div>

        {/* PROPERTY LIST DATA */}
        {isLoading ? (
          <Loading />
        ) : !properties.length ? (
          <div className="text-center mt-8">
            <h2 className="text-3xl font-bold">No properties found</h2>
          </div>
        ) : (
          <>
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
                      <p className="text-xs">
                        {item.specs.bathrooms} bathrooms
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-medium mt-2">{item.title}</p>
                  <p className="text-lg font-bold">
                    {formatRupiah(item.price)}
                  </p>
                  <p className="text-xs mt-1 text-zinc-500">
                    {item.location.address}, {item.location.city}
                  </p>
                </Link>
              ))}
            </section>

            {/* PAGINATION */}
            {pagination && (
              <div className="flex items-center justify-center gap-x-4 text-lg w-full p-10 font-medium">
                <div className="flex items-center justify-between w-full max-w-80 text-gray-500 font-medium">
                  <button
                    type="button"
                    aria-label="prev"
                    className="rounded-full border border-slate-200 hover:bg-slate-100/70 active:scale-95 transition-all cursor-pointer disabled:cursor-not-allowed"
                    disabled={!pagination.hasPrevPage}
                    onClick={() => setPage(page - 1)}
                  >
                    <ArrowLeftCircle />
                  </button>

                  <span>
                    Page {pagination.page} of {pagination.totalPages}
                  </span>

                  <button
                    type="button"
                    aria-label="next"
                    className="rounded-full border border-slate-200 hover:bg-slate-100/70 active:scale-95 transition-all cursor-pointer disabled:cursor-not-allowed"
                    disabled={!pagination.hasNextPage}
                    onClick={() => setPage(page + 1)}
                  >
                    <ArrowRightCircle />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
};

export default PropertyPage;
