import { currentUser } from "@clerk/nextjs/server";
import Image from "next/image";
import Link from "next/link";

const menuItems = [
  {
    title: "MENU",
    items: [
      {
        icon: "/home.png",
        label: "Dashboard",
        href: "/",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
      {
        icon: "/student.png",
        label: "Patients",
        href: "/list/patients",
        visible: ["superadmin", "doctor", "receptionist"],
      },
      {
        icon: "/teacher.png",
        label: "Doctors",
        href: "/list/doctors",
        visible: ["superadmin", "receptionist"],
      },
      {
        icon: "/parent.png",
        label: "Receptionists",
        href: "/list/receptionists",
        visible: ["superadmin"],
      },
      {
        icon: "/calendar.png",
        label: "Appointments",
        href: "/list/appointments",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
      {
        icon: "/assignment.png",
        label: "Encounters",
        href: "/list/encounters",
        visible: ["superadmin", "doctor"],
      },
      {
        icon: "/subject.png",
        label: "Departments",
        href: "/list/departments",
        visible: ["superadmin"],
      },
      {
        icon: "/class.png",
        label: "Services",
        href: "/list/services",
        visible: ["superadmin", "receptionist"],
      },
      {
        icon: "/lesson.png",
        label: "Doctor Sessions",
        href: "/list/doctor-sessions",
        visible: ["superadmin", "doctor", "receptionist"],
      },
      {
        icon: "/result.png",
        label: "Billing",
        href: "/list/billing",
        visible: ["superadmin", "receptionist", "patient"],
      },
      {
        icon: "/exam.png",
        label: "Invoices",
        href: "/list/invoices",
        visible: ["superadmin", "receptionist", "patient"],
      },
      {
        icon: "/attendance.png",
        label: "Payments",
        href: "/list/payments",
        visible: ["superadmin", "receptionist"],
      },
      {
        icon: "/message.png",
        label: "Taxes",
        href: "/list/taxes",
        visible: ["superadmin"],
      },
      {
        icon: "/calendar.png",
        label: "Events",
        href: "/list/events",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
      {
        icon: "/announcement.png",
        label: "Announcements",
        href: "/list/announcements",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
    ],
  },
  {
    title: "OTHER",
    items: [
      {
        icon: "/profile.png",
        label: "Profile",
        href: "/profile",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
      {
        icon: "/setting.png",
        label: "Settings",
        href: "/settings",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
      {
        icon: "/logout.png",
        label: "Logout",
        href: "/logout",
        visible: ["superadmin", "doctor", "receptionist", "patient"],
      },
    ],
  },
];

const Menu = async () => {
  const user = await currentUser();
  const role = user?.publicMetadata.role as string;
  return (
    <div className="mt-4 text-sm">
      {menuItems.map((i) => (
        <div className="flex flex-col gap-2" key={i.title}>
          <span className="hidden lg:block text-gray-400 font-light my-4">
            {i.title}
          </span>
          {i.items.map((item) => {
            if (item.visible.includes(role)) {
              return (
                <Link
                  href={item.href}
                  key={item.label}
                  className="flex items-center justify-center lg:justify-start gap-4 text-gray-500 py-2 md:px-2 rounded-md hover:bg-lamaSkyLight"
                >
                  <Image src={item.icon} alt="" width={20} height={20} />
                  <span className="hidden lg:block">{item.label}</span>
                </Link>
              );
            }
          })}
        </div>
      ))}
    </div>
  );
};

export default Menu;
