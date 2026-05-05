import DashboardContent from "@/app/components/dashboard/DashboardContent";

export const metadata = {
  title: "Chrono | Time Waste Analyzer",
  description: "Identify and eliminate time-wasting habits with precision analytics.",
};

export default function Home() {
  return (
    <main>
      <DashboardContent />
    </main>
  );
}
