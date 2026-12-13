import Shell from "@/components/studio/Shell";

export const metadata = {
  title: "Terminal · Hari Rajan N",
  alternates: { canonical: "/terminal/" },
};

export default function Page() {
  return (
    <main className="studio terminal-page" id="main" aria-label="Terminal">
      <Shell />
    </main>
  );
}
