import { Scissors } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 text-center font-body">
      <Scissors size={64} className="text-gray-300 mb-6" aria-hidden="true" />
      <h1 className="font-playfair text-4xl font-bold text-gray-800 mb-4">
        Page introuvable
      </h1>
      <p className="text-gray-500 mb-8 max-w-md">
        La page que vous recherchez n&apos;existe pas ou a été déplacée.
      </p>
      <a
        href="/"
        className="inline-flex items-center gap-2 bg-gray-800 text-white px-8 py-4 rounded-xl hover:scale-[1.03] transition-all duration-300 focus:outline-2 focus:outline-offset-2 focus:outline-gray-800"
      >
        Retour à l&apos;accueil
      </a>
    </div>
  );
}
