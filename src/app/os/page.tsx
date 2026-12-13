import Desktop from "@/components/studio/Desktop";

export const metadata = {
  title: "HariOS · Hari Rajan N",
  alternates: { canonical: "/os/" },
};

export default function Page() {
  return (
    <main className="studio os-page" id="main" aria-label="HariOS">
      <Desktop />
    </main>
  );
}
