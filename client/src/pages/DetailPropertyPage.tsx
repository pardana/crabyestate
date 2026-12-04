import { useParams } from "react-router";

const DetailPropertyPage = () => {
  const { id } = useParams();
  return (
    <div className="min-h-screen py-23 max-w-5xl mx-auto">
      Detail Property Page: {id}
    </div>
  );
};

export default DetailPropertyPage;
