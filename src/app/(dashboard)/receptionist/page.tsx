import Announcements from "@/components/Announcements";
import EventCalendarContainer from "@/components/EventCalendarContainer";
import UserCard from "@/components/UserCard";

const ReceptionistPage = ({
  searchParams,
}: {
  searchParams: { [keys: string]: string | undefined };
}) => {
  return (
    <div className="p-4 flex gap-4 flex-col md:flex-row">
      {/* LEFT */}
      <div className="w-full lg:w-2/3 flex flex-col gap-8">
        {/* USER CARDS */}
        <div className="flex gap-4 justify-between flex-wrap">
          <UserCard type="patient" />
          <UserCard type="doctor" />
          <UserCard type="appointment" />
        </div>
        {/* APPOINTMENTS LIST */}
        <div className="w-full h-[500px] bg-white p-4 rounded-md">
          <h1 className="text-xl font-semibold mb-4">Today's Appointments</h1>
          <p className="text-gray-500">Appointment management will be displayed here</p>
        </div>
      </div>
      {/* RIGHT */}
      <div className="w-full lg:w-1/3 flex flex-col gap-8">
        <EventCalendarContainer searchParams={searchParams}/>
        <Announcements />
      </div>
    </div>
  );
};

export default ReceptionistPage;
