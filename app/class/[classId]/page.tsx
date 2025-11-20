// app/class/[classId]/page.tsx
import Link from "next/link";
import Navbar from "@/components/Navbar";

// Define curriculums for Classes 1-4
const curriculum: any = {
  "1": {
    color: "text-green-600",
    border: "border-green-600",
    skills: [
      {
        category: "A. Counting",
        topics: [
          { id: "c1-counting-stars", name: "A.1 Count objects - up to 20" },
        ],
      },
      {
        category: "E. Addition",
        topics: [
          { id: "c1-addition-sums", name: "E.1 Add two numbers - sums to 10" },
        ],
      },
    ],
  },
  "2": {
    color: "text-red-500",
    border: "border-red-500",
    skills: [
      {
        category: "A. Counting Patterns",
        topics: [
          { id: "c2-skip-counting", name: "A.1 Skip-counting by 2s" },
          { id: "c2-skip-counting-stars", name: "A.1 Skip-counting by 2s" },
        ],
      },
      {
        category: "M. Place Value",
        topics: [{ id: "c2-place-value", name: "M.1 Count base-10 blocks" }],
      },
      {
        category: "Q. Time",
        topics: [
          { id: "c2-time-clock", name: "Q.1 Read clocks and write times" },
        ],
      },
      {
        category: "P. Money",
        topics: [{ id: "c2-money-coins", name: "P.1 Count pennies and dimes" }],
      },
    ],
  },
  "3": {
    color: "text-blue-600",
    border: "border-blue-600",
    skills: [
      {
        category: "F. Multiplication",
        topics: [
          { id: "c3-multiplication", name: "F.1 Multiply 1-digit numbers" },
        ],
      },
      {
        category: "W. Fractions",
        topics: [
          {
            id: "c3-fractions-visual",
            name: "W.1 Identify fractions of a shape",
          },
        ],
      },
      {
        category: "K. Geometry",
        topics: [
          { id: "c3-geometry-sides", name: "K.1 Identify sides and vertices" },
        ],
      },
    ],
  },
  "4": {
    color: "text-purple-600",
    border: "border-purple-600",
    skills: [
      {
        category: "D. Division",
        topics: [{ id: "c4-division-basic", name: "D.1 Division facts to 10" }],
      },
    ],
  },
};

export default async function ClassPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;
  const data = curriculum[classId] || curriculum["3"]; // Default to Class 2 if ID not found

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <div className="max-w-5xl mx-auto p-4 md:p-8">
        {/* Header with Dynamic Color */}
        <div className={`border-b-4 ${data.border} pb-4 mb-8`}>
          <h1 className={`text-3xl md:text-4xl font-bold ${data.color}`}>
            Class {classId} Maths
          </h1>
          <p className="text-gray-600 mt-2 text-sm md:text-base">
            Here is a list of all of the maths skills students learn in Class{" "}
            {classId}!
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
          {data.skills.map((skill: any, idx: number) => (
            <div key={idx}>
              <h3
                className={`text-lg font-bold mb-3 ${data.color.replace(
                  "text-",
                  "text-dark-"
                )}`}
                style={{ filter: "brightness(0.8)" }}
              >
                {skill.category}
              </h3>
              <ul className="text-sm space-y-2 text-gray-700">
                {skill.topics.map((t: any) => (
                  <li
                    key={t.id}
                    className="flex items-start gap-2 group cursor-pointer"
                  >
                    {/* Hover Effect Square */}
                    <span
                      className={`mt-1.5 w-1.5 h-1.5 bg-gray-300 rounded-sm group-hover:bg-${
                        data.color.split("-")[1]
                      }-500 transition-colors`}
                    ></span>

                    <Link
                      href={`/practice/${t.id}`}
                      className="group-hover:underline group-hover:text-blue-600 transition-colors leading-relaxed"
                    >
                      {t.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
