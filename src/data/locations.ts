export interface Location {
  name: string;
  address: string;
  city: string;
  phone: string;
  hours: string;
}

export const locations: Location[] = [
  {
    name: "Downtown",
    address: "123 Culinary Avenue, Food District",
    city: "New York, NY 10001",
    phone: "+1 (555) 123-4567",
    hours: "11:00 AM - 11:00 PM",
  },
  {
    name: "Midtown",
    address: "456 Gourmet Street, Kitchen Quarter",
    city: "New York, NY 10018",
    phone: "+1 (555) 234-5678",
    hours: "11:00 AM - 10:00 PM",
  },
  {
    name: "Brooklyn Heights",
    address: "789 Flavor Boulevard, Taste Row",
    city: "Brooklyn, NY 11201",
    phone: "+1 (555) 345-6789",
    hours: "10:00 AM - 10:00 PM",
  },
];
