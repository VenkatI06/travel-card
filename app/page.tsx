import DestinationCard from "@/components/DestinationCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-100 via-cyan-50 to-blue-100 flex flex-col items-center justify-center px-6 py-16">

      <h1 className="text-5xl font-extrabold text-gray-800 text-center">
        Discover Your Next Adventure
      </h1>

      <p className="mt-4 max-w-2xl text-center text-gray-600">
        Explore handpicked luxury destinations with unforgettable
        experiences, premium stays, and exclusive prices.
      </p>

      <div className="mt-12">
        <DestinationCard />
      </div>

    </main>
  );
}