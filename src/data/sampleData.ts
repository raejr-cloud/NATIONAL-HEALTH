export type Appointment = {
  id: string;
  month: string;
  day: string;
  weekday: string;
  time: string;
  title: string;
  clinician: string;
  location: string;
  kind: "in-person" | "video";
};

export const profile = {
  name: "Alex Morgan",
  initials: "AM",
  dateOfBirth: "May 14, 1988",
  memberSince: "2021",
  bloodType: "O+",
  primaryCare: "Dr. Jordan Lee",
};

export const appointments: Appointment[] = [
  {
    id: "appt-1",
    month: "NOV",
    day: "21",
    weekday: "Friday",
    time: "10:30 AM",
    title: "Annual wellness visit",
    clinician: "Dr. Jordan Lee",
    location: "Northside Family Clinic",
    kind: "in-person",
  },
  {
    id: "appt-2",
    month: "DEC",
    day: "04",
    weekday: "Thursday",
    time: "2:00 PM",
    title: "Dermatology follow-up",
    clinician: "Dr. Sam Rivera",
    location: "Video appointment",
    kind: "video",
  },
];

export const visits = [
  {
    id: "visit-1",
    date: "October 08, 2025",
    title: "Routine check-up",
    clinician: "Dr. Jordan Lee",
    detail: "Northside Family Clinic",
    tag: "Primary care",
  },
  {
    id: "visit-2",
    date: "August 19, 2025",
    title: "Skin consultation",
    clinician: "Dr. Sam Rivera",
    detail: "Riverside Dermatology",
    tag: "Specialist",
  },
  {
    id: "visit-3",
    date: "June 02, 2025",
    title: "Seasonal allergy review",
    clinician: "Dr. Jordan Lee",
    detail: "Northside Family Clinic",
    tag: "Primary care",
  },
];

export const diagnoses = [
  { name: "Seasonal allergic rhinitis", since: "Recorded Jun 02, 2025", status: "Active" },
  { name: "Mild asthma", since: "Recorded Mar 14, 2023", status: "Managed" },
  { name: "Vitamin D deficiency", since: "Recorded Jan 20, 2022", status: "Resolved" },
];

export const medications = [
  { name: "Cetirizine", dosage: "10 mg · once daily as needed", note: "For seasonal allergies" },
  { name: "Vitamin D3", dosage: "1,000 IU · once daily", note: "Daily supplement" },
];

export const allergies = [
  { name: "Grass pollen", reaction: "Sneezing, itchy eyes", severity: "Moderate" },
  { name: "Dust mites", reaction: "Congestion", severity: "Mild" },
];
