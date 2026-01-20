import Header from "@/app/ui/header";

export default function Home() {
  return (
    <main
      className={`h-screen bg-[url('/header-v2.webp')] bg-top bg-no-repeat bg-contain`}
    >
      <Header />
    </main>
  );
}
