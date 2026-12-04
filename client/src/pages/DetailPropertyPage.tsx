import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { getDetailProperty } from "../services/propertyService";
import Loading from "../components/loading";
import ErrorPage from "./ErrorPage";
import { formatRupiah } from "../utils/format";
import {
  BathIcon,
  BedDouble,
  House,
  Landmark,
  LandPlot,
  MapPin,
  UserIcon,
} from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";

const DetailPropertyPage = () => {
  const { id } = useParams();

  const { data, isLoading, isError } = useQuery({
    queryKey: ["PropertyDetail", id],
    queryFn: () => getDetailProperty(id as string),
  });

  if (isLoading) {
    return <Loading />;
  }

  if (!data?.status) {
    return (
      <ErrorPage
        statusCode={404}
        statusTitle="Page Not Found"
        statusDescription="The page you are looking for does not exist."
      />
    );
  }

  if (isError) {
    return (
      <ErrorPage
        statusCode={500}
        statusTitle="Internal Server Error"
        statusDescription="An unexpected error occurred. Please try again later."
      />
    );
  }

  const property = data.data;

  return (
    property && (
      <main className="bg-slate-100 min-h-screen py-24">
        {/* Image thumbnail */}
        <section className="mx-5">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-2 gap-y-4">
            {property.media.map((item, index) => (
              <img
                src={item.url}
                key={item.image_id}
                className={`${index === 0 ? "row-span-2 h-full" : "row-span-1 h-40"} rounded-xl object-cover w-full`}
              />
            ))}
          </div>
        </section>

        {/* Property details */}
        <section className="mt-3 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-2">
            {/* Property Information */}
            <div className="bg-white border-zinc-200 border rounded-xl p-4 col-span-2 leading-8">
              <div className="flex gap-x-1 my-3">
                <div className="rounded-3xl items-center justify-center bg-blue-500 p-2">
                  <p className="font-bold capitalize text-white text-xs">
                    {property.property_type}
                  </p>
                </div>

                <div className="rounded-3xl items-center justify-center bg-blue-500 p-2">
                  {property.listing_type === "SELL" ? (
                    <p className="font-bold capitalize text-white text-xs">
                      For Sale
                    </p>
                  ) : (
                    <p className="font-bold capitalize text-white text-xs">
                      For Rent
                    </p>
                  )}
                </div>
              </div>
              <h1 className="text-xl font-semibold">{property.title}</h1>
              <h2 className="font-medium text-blue-500">
                {formatRupiah(property.price)}
              </h2>
              <p className="text-sm leading-6">{property.description}</p>
              <div className="flex gap-x-0.5 items-center py-2">
                <MapPin className="size-4" />
                <p className="text-xs">
                  {property.location.address}, {property.location.city},{" "}
                  {property.location.state}
                </p>
              </div>

              {/* Specs */}
              <div className="flex mt-2 gap-x-1.5">
                <div className="flex items-center gap-x-0.5 justify-center">
                  <BedDouble className="size-4" />
                  <p className="text-xs">{property.specs.bedrooms} Bedrooms</p>
                </div>
                <div className="flex items-center gap-x-0.5 justify-center">
                  <BathIcon className="size-4" />
                  <p className="text-xs">
                    {property.specs.bathrooms} Bathrooms
                  </p>
                </div>
                <div className="flex items-center gap-x-0.5 justify-center">
                  <House className="size-4" />
                  <p className="text-xs">{property.specs.building_area} m²</p>
                </div>
                <div className="flex items-center gap-x-0.5 justify-center">
                  <LandPlot className="size-4" />
                  <p className="text-xs">{property.specs.surface_area} m²</p>
                </div>
                <div className="flex items-center gap-x-0.5 justify-center">
                  <Landmark className="size-4" />
                  <p className="text-xs">{property.specs.floors} Floors</p>
                </div>
              </div>

              {/* Amenities */}
              <p className="text-base font-medium mt-6">Amenities</p>
              <div className="flex leading-8 mt-2 gap-x-2">
                {property.amenities.map((item, index) => (
                  <div
                    key={`amenity-${index}`}
                    className="rounded-3xl items-center justify-center bg-gray-500/70 p-2"
                  >
                    <p className="font-bold capitalize text-white text-xs">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Map */}
              <MapContainer
                center={[
                  property.location.coordinates[1],
                  property.location.coordinates[0],
                ]}
                zoom={15}
                scrollWheelZoom={false}
                className="h-100 w-full rounded-md mt-5"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker
                  position={[
                    property.location.coordinates[1],
                    property.location.coordinates[0],
                  ]}
                >
                  <Popup>
                    <div className="min-w-45">
                      <h3 className="font-bold">{property.title}</h3>
                      <p className="text-sm">
                        {property.location.address}, {property.location.state}
                      </p>
                    </div>
                  </Popup>
                </Marker>
              </MapContainer>

              {/* Agent User */}
              <div className="flex my-5">
                <div className="flex gap-x-1 justify-center items-center">
                  <div className="rounded-full bg-zinc-300 p-2">
                    <UserIcon className="size-3" />
                  </div>
                  <p className="text-xs">Agency by {property.agent?.name}</p>
                </div>
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white border-zinc-200 border rounded-xl p-4 ">
              <h1 className="text-xl font-bold mb-2">Contact</h1>
            </div>
          </div>
        </section>
      </main>
    )
  );
};

export default DetailPropertyPage;
