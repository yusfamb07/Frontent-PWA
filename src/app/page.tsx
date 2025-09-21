"use client";

import Image from "next/image";
import PCSNews from "./components/PSCNews";
import Link from "next/link";
import { Bell, Clock, History, LogOut } from "lucide-react";

export default function Home() {
  const users = [
    {
      id: 1,
      name: "Jefril",
      status: "Sahid",
      img: "/avatars/user-1.png",
      color: "bg-blue-200",
    },
    {
      id: 2,
      name: "Zasami",
      status: "BSD",
      img: "/avatars/user-2.png",
      color: "bg-yellow-200",
    },
    {
      id: 3,
      name: "Sam",
      status: "Sahid",
      img: "/avatars/user-3.png",
      color: "bg-gray-200",
    },
    {
      id: 4,
      name: "Aldo",
      status: "Sahid",
      img: "/avatars/user-4.png",
      color: "bg-orange-200",
    },
    {
      id: 5,
      name: "Erwin",
      status: "Sahid",
      img: "/avatars/user-5.png",
      color: "bg-green-200",
    },
    {
      id: 6,
      name: "Arye",
      status: "BSD",
      img: "/avatars/user-2.png",
      color: "bg-gray-300",
    },
    {
      id: 7,
      name: "Risya",
      status: "BSD",
      img: "/avatars/user-4.png",
      color: "bg-red-300",
    },
    {
      id: 8,
      name: "Nesha",
      status: "WFH",
      img: "/avatars/user-1.png",
      color: "bg-red-400",
    },
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <div className="fixed top-0 left-0 w-full shadow p-4 bg-white z-50">
        <header className="flex items-center justify-between max-w-4xl mx-auto">
          <h1 className="text-xl font-bold text-red-600">KerjaYuk!</h1>
          <Link
            href="/notification"
            className="p-2 rounded-full hover:bg-gray-200"
          >
            <Bell className="w-6 h-6 text-black" />
          </Link>
        </header>
      </div>

      {/* Content */}
      <div className="pt-24 px-1 max-w-4xl mx-auto space-y-6">
        {/* Profile Card */}
        <section className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4 rounded-2xl shadow">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Image
                src="/avatars/profile.png"
                width={48}
                height={48}
                alt="profile"
                className="rounded-full bg-gray-700"
              />
              <div>
                <h2 className="font-bold">Tabay</h2>
                <p className="text-sm opacity-90">UI/UX Designer</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs opacity-80">Member since</p>
              <p className="text-lg font-bold">01 Juni 2021</p>
            </div>
          </div>

          <div className="flex justify-between mt-4 text-sm">
            <p>
              Location <span className="font-semibold">Kantor Sahid</span>
            </p>
            <p className="opacity-80">ICO</p>
          </div>
        </section>

        {/* Activity */}
        <section className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-semibold mb-4">Today's activity</h2>
          <div className="grid grid-cols-3 text-center gap-4">
            <div>
              <Clock className="mx-auto w-8 h-8 text-red-500" />
              <p className="font-bold text-lg mt-1">08:30</p>
              <p className="text-sm text-gray-500">Check In</p>
            </div>
            <div>
              <History className="mx-auto w-8 h-8 text-red-500" />
              <p className="font-bold text-lg text-red-600 mt-1">03:00:00</p>
              <p className="text-sm text-gray-500">Working Hours</p>
            </div>
            <div>
              <LogOut className="mx-auto w-8 h-8 text-red-500" />
              <p className="font-bold text-lg mt-1">--:--</p>
              <p className="text-sm text-gray-500">Check Out</p>
            </div>
          </div>
        </section>

        {/* News */}
        <section>
          <PCSNews />
        </section>

        {/* Online Users */}
        <section>
          <h3 className="font-bold mb-2">Online</h3>
          <div className="bg-white p-4 rounded-3xl shadow">
            <div className="flex -space-x-3 justify-center">
              {users.map((user, idx) => (
                <div
                  key={user.id}
                  className="flex flex-col items-center w-15 relative z-20"
                  style={{ zIndex: users.length - idx }}
                >
                  <div
                    className={`w-12 h-12 rounded-full ring-2 ring-white overflow-hidden flex items-center justify-center ${user.color}`}
                  >
                    <Image
                      src={user.img}
                      alt={user.name}
                      width={48}
                      height={48}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                  </div>
                  <p className="font-semibold text-xs truncate">{user.name}</p>
                  <p className="text-gray-800 text-xs truncate">
                    {user.status}
                  </p>
                </div>
              ))}

              {/* More users */}
              <div className="flex flex-col items-center w-12 relative z-0">
                <div className="w-12 h-12 rounded-full bg-gradient-to-r from-pink-500 to-red-500 flex flex-col items-center justify-center text-white text-[10px] font-bold ring-2 ring-white leading-tight">
                  <span>10</span>
                  <span>more</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
