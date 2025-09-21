"use client";

import { ArrowLeft, CheckCircle2, XCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Notification = {
  id: number;
  type: "Reimbursement" | "Sickness" | "Overtime";
  status: "approved" | "rejected" | "processing";
  message: string;
  date: string;
  icon: string;
};

const notifications: Notification[] = [
  {
    id: 1,
    type: "Reimbursement",
    status: "approved",
    message:
      'Your submission "Lorem ipsum dolor sit amet..." with the total cost of 50,000 has been <span class="font-bold">paid</span>, please check your BRIMO application, Thank you',
    date: "Today",
    icon: "/reimburse.png",
  },
  {
    id: 2,
    type: "Reimbursement",
    status: "rejected",
    message:
      'Your submission "description" has been <span class="font-bold">rejected</span>, please click for details.',
    date: "Yesterday",
    icon: "/reimburse.png",
  },
  {
    id: 3,
    type: "Reimbursement",
    status: "processing",
    message:
      "Your submission will be <span class='font-bold'>processed</span> according to the reimbursement schedule. Please wait",
    date: "2022-10-06",
    icon: "/reimburse.png",
  },
  {
    id: 4,
    type: "Sickness",
    status: "approved",
    message:
      "Your submission has been <span class='font-bold'>approved</span> by the Superior.",
    date: "2022-10-05",
    icon: "/sickness.png",
  },
  {
    id: 5,
    type: "Sickness",
    status: "rejected",
    message:
      "Your submission has been <span class='font-bold'>rejected</span>, please confirm with your Superior.",
    date: "2022-10-05",
    icon: "/sickness.png",
  },
  {
    id: 6,
    type: "Sickness",
    status: "processing",
    message:
      "Your submission is being <span class='font-bold'>reviewed</span> by the Superior for the approval process, please wait.",
    date: "2022-10-05",
    icon: "/sickness.png",
  },
  {
    id: 7,
    type: "Overtime",
    status: "approved",
    message:
      "Your submission has been <span class='font-bold'>approved</span> by the Superior.",
    date: "2022-10-05",
    icon: "/overtime.png",
  },
  {
    id: 8,
    type: "Overtime",
    status: "rejected",
    message:
      "Your submission has been <span class='font-bold'>rejected</span>, please confirm with your Superior.",
    date: "2022-10-05",
    icon: "/overtime.png",
  },
  {
    id: 9,
    type: "Overtime",
    status: "processing",
    message:
      "Your submission is being <span class='font-bold'>reviewed</span> by the Superior for the approval process, please wait.",
    date: "2022-10-05",
    icon: "/overtime.png",
  },
];

export default function NotificationPage() {
  const getStatusIcon = (status: Notification["status"]) => {
    switch (status) {
      case "approved":
        return <CheckCircle2 className="text-green-500 w-5 h-5" />;
      case "rejected":
        return <XCircle className="text-red-500 w-5 h-5" />;
      case "processing":
        return <Loader2 className="text-blue-500 w-5 h-5" />;
    }
  };

  const getBgColor = (status: Notification["status"]) => {
    if (status === "approved") return "bg-blue-50";
    return "bg-white";
  };

  return (
    <main className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full bg-white shadow flex items-center px-4 py-3 z-50">
        <Link href="/" className="flex items-center">
          <ArrowLeft className="w-6 h-6 mr-4 text-gray-800" />
          <span className="sr-only">Back</span>
        </Link>{" "}
        <h1 className="text-lg font-bold text-red-600">Notification</h1>
      </header>

      {/* List Notification */}
      <div className="pt-16 space-y-3">
        {notifications.map((notif) => (
          <div
            key={notif.id}
            className={`flex items-start gap-3 p-3 shadow-xs ${getBgColor(
              notif.status
            )}`}
          >
            <div className="relative">
              <Image
                src={notif.icon}
                alt={notif.type}
                width={40}
                height={40}
                className="rounded-lg bg-gradient-to-r from-pink-500 to-red-500 p-2"
              />
              <div className="absolute -bottom-1 -right-1 bg-white rounded-full p-0.5">
                {getStatusIcon(notif.status)}
              </div>
            </div>

            <div className="flex-1">
              <div className="flex justify-between items-center mb-1">
                <h3 className="font-bold">{notif.type}</h3>
                <span className="text-xs text-gray-400">{notif.date}</span>
              </div>
              <p
                className="text-sm text-gray-700"
                dangerouslySetInnerHTML={{ __html: notif.message }}
              />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
