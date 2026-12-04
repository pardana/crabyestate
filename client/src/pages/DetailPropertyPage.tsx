import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router";
import { getDetailProperty } from "../services/propertyService";
import Loading from "../components/loading";
import ErrorPage from "./ErrorPage";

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

  return (
    <div className="min-h-screen py-23 max-w-5xl mx-auto">
      Detail Property Page: {id}
    </div>
  );
};

export default DetailPropertyPage;
