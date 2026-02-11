import Header from "@/app/ui/header";
import Image from "next/image";
import Link from "next/link";
import ArticleCard from "./ui/home/article-card";



const asideItems = [{
  image: '/articulo_header_1.jpg',
  underImage: 'music news',
  title: 'Billie Eilish slams fellow celebrities for not using platforms to speak out over ICE',
  content: `Eilish has been an outspoken critic of ICE's policies.`,
  last_update: 'Updated 15 days ago'
}]

export default function Home() {
  return (
    <main className={`relative`}>
      <div className="absolute top-0 left-0 w-full h-100 -z-10 bg-[url('/header-v2.webp')] bg-top bg-no-repeat bg-cover" />
      <Header />
      <section className="px-36 mt-4">
        <Link
          className="uppercase text-yellow-50 font-extrabold text-lg"
          href={"#"}
        >
          cover story | dry cleaning{" "}
        </Link>
      </section>
      <section className="flex px-36 mt-20 gap-10 max-w-[1200px] mx-auto">
        <div className="max-w-[65%]">
          <article>
            <div className="relative">
              <Image
                className="absolute top-0 left-8 -mt-14 z-10" 
                alt="logo"
                width={320}
                height={50}
                src={"/homepage-logo.svg"}
              />
              <div className="overflow-hidden">
                <Image
                  alt="women_magazine"
                  width={1200}
                  height={200}
                  className="duration-500 ease-in-out hover:scale-110 hover:transition-all "
                  style={{
                    objectFit: "none",
                    maxHeight: "320px",
                    zoom: 1.35,
                  }}
                  src={"/magazine_portada.webp"}
                />
              </div>
            </div>
          </article>
        </div>
        <aside className="flex flex-col gap-4 min-w-2xs w-[25%] max-w-[35%]">
          <div className="flex flex-col gap-2 border-t-yellow-50 border-t-2 pt-2">
            <h2 className="text-2xl font-extrabold text-yellow-50">
              LATEST NEWS
            </h2>
            <ul className="flex flex-col gap-2">
              {
                asideItems.map( item => (<ArticleCard item={item} />))
              }
              
            </ul>
          </div>
        </aside>
      </section>
    </main>
  );
}
