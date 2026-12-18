"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const pathname = usePathname();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: "▦" },
    { name: "Communities", path: "/communities", icon: "♧" },
    { name: "Resource Sectors", path: "/sectors", icon: "▤" },
    { name: "Resource Requests", path: "/requests", icon: "☷" },
    { name: "AI Recommendations", path: "/ai", icon: "✧" }
  ];

  return (
    <aside className="w-full bg-white border-b border-gray-200 md:fixed md:left-0 md:top-0 md:h-screen md:w-64 md:border-r">

      <div className="p-6 border-b">
        <h1 className="text-2xl font-bold text-violet-700">
          EquiResource
        </h1>

        <p className="text-xs text-gray-500 mt-1">
          Public Resource Allocation
        </p>
      </div>

      <nav className="p-4 flex gap-2 overflow-x-auto md:block">

        {menuItems.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            className={`flex items-center gap-3 rounded-xl px-4 py-3 mb-2 whitespace-nowrap transition ${
              pathname === item.path
                ? "bg-violet-100 text-violet-800 font-semibold"
                : "text-gray-600 hover:bg-violet-50"
            }`}
          >
            <span>{item.icon}</span>
            {item.name}
          </Link>
        ))}

      </nav>

      <div className="hidden md:block p-4 m-4 rounded-xl bg-violet-50">
        <h3 className="font-semibold text-violet-800">
          Fair Distribution
        </h3>

        <p className="text-xs text-violet-600 mt-2">
          Helping communities receive resources
          based on their actual needs.
        </p>
      </div>

    </aside>
  );
}