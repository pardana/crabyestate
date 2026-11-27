import { Link } from "react-router";

interface Props {
  statusCode?: number;
  statusTitle?: string;
  statusDescription?: string;
}

const ErrorPage = ({ statusCode, statusTitle, statusDescription }: Props) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="flex flex-col items-center justify-center text-sm max-md:px-4">
        <h1 className="text-8xl md:text-9xl font-bold text-gray-500">
          {statusCode}
        </h1>
        <div className="h-1 w-16 rounded bg-gray-500 my-5 md:my-7"></div>
        <p className="text-2xl md:text-3xl font-bold text-gray-800">
          {statusTitle}
        </p>
        <p className="text-sm md:text-base mt-4 text-gray-500 max-w-md text-center">
          {statusDescription}
        </p>
        <div className="flex items-center gap-4 mt-6">
          <Link
            to="/"
            className="bg-gray-800 hover:bg-black px-7 py-2.5 text-white rounded-md active:scale-95 transition-all"
          >
            Return Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;
