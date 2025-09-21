"use client";

import { Home, CalendarCheck2, LogOut, FileText, Settings } from "lucide-react";
import Link from "next/link";

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-0 w-full bg-white shadow-md border-t z-50">
      <div className="flex justify-around items-center h-16 relative">
        <Link
          href="#"
          className="flex flex-col items-center justify-center text-red-500"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs font-bold">Home</span>
        </Link>

        <Link
          href="#"
          className="flex flex-col items-center justify-center text-gray-400"
        >
          <CalendarCheck2 className="w-6 h-6" />
          <span className="text-xs">Attendance</span>
        </Link>

        <Link
          href="#"
          className="absolute -top-6 flex flex-col items-center justify-center"
        >
          <div className="w-14 h-14 rounded-full bg-red-500 flex items-center justify-center shadow-lg">
            <LogOut className="w-7 h-7 text-white" />
          </div>
          <span className="text-xs font-bold text-red-500 mt-1">Check Out</span>
        </Link>

        <Link
          href="#"
          className="flex flex-col items-center justify-center text-gray-400"
        >
          <FileText className="w-6 h-6" />
          <span className="text-xs">Form</span>
        </Link>

        <Link
          href="#"
          className="flex flex-col items-center justify-center text-gray-400"
        >
          <Settings className="w-6 h-6" />
          <span className="text-xs">Setting</span>
        </Link>
      </div>
    </nav>
  );
}
