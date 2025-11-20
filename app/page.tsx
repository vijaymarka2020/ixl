import Link from "next/link";
import Navbar from "@/components/Navbar";

const classes = [
  { id: "lkg", name: "LKG", color: "border-green-500 text-green-600" },
  { id: "ukg", name: "UKG", color: "border-orange-400 text-orange-500" },
  { id: "1", name: "Class I", color: "border-green-600 text-green-700" },
  { id: "2", name: "Class II", color: "border-red-400 text-red-500" },
  { id: "3", name: "Class III", color: "border-blue-400 text-blue-500" },
  { id: "4", name: "Class IV", color: "border-purple-400 text-purple-500" },
  { id: "5", name: "Class V", color: "border-teal-400 text-teal-500" },
  { id: "6", name: "Class VI", color: "border-yellow-500 text-yellow-600" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#e3f6fd]">
      <Navbar />
      <div className="max-w-6xl mx-auto py-10 px-4">
        <h1 className="text-center text-3xl font-light text-gray-700 mb-8">
          IXL is personalised learning
        </h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {classes.map((c) => (
            // FIXED: Now correctly links to /class/[id] for ALL classes
            <Link
              href={`/class/${c.id}`}
              key={c.id}
              className={`bg-white p-6 rounded shadow-sm hover:shadow-md transition border-l-4 ${c.color} flex flex-col gap-2 h-40`}
            >
              <div
                className={`w-8 h-8 flex items-center justify-center font-bold text-white text-sm rounded ${c.color
                  .replace("text", "bg")
                  .replace("border", "bg")}`}
              >
                {c.id}
              </div>
              <h2 className={`text-xl font-bold ${c.color}`}>{c.name}</h2>
              <p className="text-xs text-gray-400">Maths • English</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
