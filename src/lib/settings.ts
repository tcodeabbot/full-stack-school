export const ITEM_PER_PAGE = 10

type RouteAccessMap = {
  [key: string]: string[];
};

export const routeAccessMap: RouteAccessMap = {
  "/superadmin(.*)": ["superadmin"],
  "/doctor(.*)": ["doctor"],
  "/receptionist(.*)": ["receptionist"],
  "/patient(.*)": ["patient"],
  "/list/doctors": ["superadmin", "receptionist"],
  "/list/patients": ["superadmin", "doctor", "receptionist"],
  "/list/receptionists": ["superadmin"],
  "/list/departments": ["superadmin"],
  "/list/services": ["superadmin", "receptionist"],
  "/list/appointments": ["superadmin", "doctor", "receptionist", "patient"],
  "/list/encounters": ["superadmin", "doctor"],
  "/list/doctor-sessions": ["superadmin", "doctor", "receptionist"],
  "/list/billing": ["superadmin", "receptionist", "patient"],
  "/list/invoices": ["superadmin", "receptionist", "patient"],
  "/list/payments": ["superadmin", "receptionist"],
  "/list/taxes": ["superadmin"],
  "/list/events": ["superadmin", "doctor", "receptionist", "patient"],
  "/list/announcements": ["superadmin", "doctor", "receptionist", "patient"],
};
