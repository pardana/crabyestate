import { motion } from "framer-motion";

const Loading = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-100">
      <motion.div
        className="h-16 w-16 rounded-full border-6 border-gray-300 border-t-blue-500"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
      />
    </div>
  );
};

export default Loading;
