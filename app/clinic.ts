// Change these values to personalize the demo for each clinic.
export type Clinic = {
  name: string;
  city: string;
  phone: string;
  tel: string;
  address: string;
  hours: [days: string, time: string][];
  doctor: string;
  services: [title: string, description: string][];
};

export const clinic: Clinic = {
  name: "Maple Grove Dental",
  city: "Raleigh, NC",
  phone: "(919) 555-0142",
  tel: "+19195550142",
  address: "123 Sample Street, Raleigh, NC",
  hours: [["Monday to Thursday", "8am to 5pm"], ["Friday", "8am to 1pm"], ["Weekend", "Closed"]],
  doctor: "Dr. Jordan Ellis",
  services: [
    ["Emergency care", "Toothache or a broken tooth? Call us for the earliest opening."],
    ["Dental implants", "Replace missing teeth with a fixed, natural-looking result."],
    ["Invisalign", "Straighten your teeth with clear, removable aligners."],
    ["Teeth whitening", "In-office and take-home options for a brighter smile."],
    ["Family checkups", "Cleanings and exams for children and adults."],
  ],
};
