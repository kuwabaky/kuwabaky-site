export type PrivacyTopic = "photos" | "notifications" | "externalLinks" | "calendarFile";

export type AppGroup = {
  id: string;
  title: string;
  apps: {
    slug: string;
    name: string;
    topics: PrivacyTopic[];
  }[];
};
