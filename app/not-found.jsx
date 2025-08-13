// import Link from "next/link";
// import { Button } from "@/components/ui/button";

// export default function NotFound() {
//   return (
//     <div className="flex flex-col items-center justify-center min-h-[100vh] px-4 text-center">
//       <h1 className="text-6xl font-bold gradient-title mb-4">404</h1>
//       <h2 className="text-2xl font-semibold mb-4">Page Not Found</h2>
//       <p className="text-gray-600 mb-8">
//         Oops! The page you&apos;re looking for doesn&apos;t exist or has been
//         moved.
//       </p>
//       <Link href="/">
//         <Button>Return Home</Button>
//       </Link>
//     </div>
//   );
// }

import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 text-center bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-black">
      {/* 404 with pulse animation */}
      <h1 className="text-8xl font-bold gradient-title drop-shadow-lg mb-4 animate-pulse">
        404
      </h1>

      <h2 className="text-2xl font-semibold mb-4 animate-fadeIn">
        Page Not Found
      </h2>

      <p className="text-gray-600 dark:text-gray-300 max-w-md mb-8 animate-fadeIn delay-200">
        Oops! The page you&apos;re looking for doesn&apos;t exist or may have
        been moved.
      </p>

      <Link href="/" className="animate-fadeIn delay-300">
        <Button className="px-6 py-3 text-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105">
          Return Home
        </Button>
      </Link>
    </div>
  );
}
