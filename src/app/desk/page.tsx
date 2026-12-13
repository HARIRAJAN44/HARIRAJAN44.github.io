import Desk from "@/components/studio/Desk";

export const metadata = {
  title: "3D Desk · Hari Rajan N",
  alternates: { canonical: "/desk/" },
};

export default function Page() {
  return (
    <main className="studio desk-page" id="main" aria-label="3D Desk">
      <Desk />
    </main>
  );
}
