export const languages = [
  { value: "en", label: "English" },
  { value: "de", label: "German" },
  { value: "fr", label: "French" },
  { value: "vi", label: "Vietnamese" },
];

export const timezones = [
  { value: "utc", label: "UTC" },
  { value: "pst", label: "Pacific Time (UTC-8)" },
  { value: "cet", label: "Central European Time (UTC+1)" },
  { value: "ict", label: "Indochina Time (UTC+7)" },
];

export const notificationOptions = [
  {
    id: "mentions",
    label: "Mentions",
    description: "When someone writes your name in a thread.",
    defaultChecked: true,
  },
  {
    id: "digest",
    label: "Weekly digest",
    description: "A summary of activity every Monday morning.",
    defaultChecked: true,
  },
  {
    id: "product",
    label: "Product news",
    description: "New features, once or twice a month.",
    defaultChecked: false,
  },
];
