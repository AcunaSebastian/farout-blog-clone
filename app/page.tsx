import Header from "@/app/ui/header";
import Image from "next/image";
import Link from "next/link";
import ArticleCard from "./ui/home/article-card";
import ListCardItem from "./ui/home/list-card-item";
import { ChevronRightIcon } from "@heroicons/react/24/outline";



// Forzar Server-Side Rendering: renderiza en cada petición en lugar de en build time
export const dynamic = 'force-static';

const asideItems = [{
  image: '/articulo_header_1.jpg',
  underImage: 'music news',
  title: 'Billie Eilish slams fellow celebrities for not using platforms to speak out over ICE',
  content: `Eilish has been an outspoken critic of ICE's policies.`,
  last_update: 'Updated 15 days ago'
},
{
  image: '/articulo_header_2.jpg',
  underImage: 'music news',
  title: 'Wolf Alice announce huge Finsbury Park show this summer',
  content: `The show takes place on July 5th.`,
  last_update: 'Updated 16 days ago'
},
{
  image: '/articulo_header_3.jpg',
  underImage: 'music news',
  title: 'New report claims class bias should be illegal in culture industries',
  content: `The Class Ceiling review has published its findings.`,
  last_update: 'Updated 16 days ago'
}
]

const mainListItems = [
  {
    title:"Seera - 'Sarab' EP review: Pandora's box has well and truly been opened",
    content:"Bursting with ideas.",
    last_update: 'Updated 16 days ago',
    category:"Album Reviews",
    image: '/listado_principal/list_image_1.webp',
  },
  {
    title:"The history books via Hillsborough, please: 7 Sheffield landmarks Arctic Monkeys reference on their debut album",
    content:"Be written in my heart.",
    last_update: 'Updated 16 days ago',
    category:"Features",
    image: '/listado_principal/list_image_2.webp',
  },
  {
    title:"The Cover Uncovered: Erica Eyres talks us through her unnerving artwork for Dry Cleaning’s ‘Secret Love’",
    content:"Unnerving.",
    last_update: 'Updated 16 days ago',
    category:"Interviews",
    image: '/listado_principal/list_image_3.webp',
  },
  {
    title:"SThe Big Indie Playlist: The best new music of the week",
    content:"Another week of incredible releases…",
    last_update: 'Updated 16 days ago',
    category:"Playlists",
    image: '/listado_principal/list_image_4.webp',
  },
  {
    title:"Five musicians who were overqualified for punk music",
    content:"DIY or die…",
    last_update: 'Updated 17 days ago',
    category:"Lists",
    image: '/listado_principal/list_image_5.jpg',
  }
];

export default function Home() {
  return (
    <main className={`relative `}>
      <div className="absolute top-0 left-0 w-full h-100 -z-10 bg-[url('/header-v2.webp')] bg-top bg-no-repeat bg-cover" />
      <Header />
      <section className="px-24 mt-4 max-w-[1250px] mx-auto">
        <Link
          className="uppercase text-yellow-50 font-extrabold text-lg"
          href={"#"}
        >
          cover story | dry cleaning{" "}
        </Link>
      </section>
      <section className="flex px-24 mt-20 pb-4 gap-10 max-w-[1250px] mx-auto">
        <section className="max-w-[70%]">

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

          <article className="mt-4 pl-36">
            <header className="flex flex-col gap-2">
              <span className="text-lg text-red-900">List</span>
              <h1 className="text-2xl font-bold">Five lucky actors who narrowly missed out on career-killing roles</h1>
              <p className=" text-gray-500">Losing work never felt so good.</p>
              <p className="text-sm text-gray-500 flex items-center gap-2 pb-2">
                <span className="font-extrabold shrink-0 uppercase">Updated 15 days ago</span>
                <span className="flex-1 border-b border-gray-300 min-h-px" aria-hidden />
              </p>
            </header>

            <section className="mt-4 flex flex-col gap-4">
                  {
                    mainListItems.map((item) => {return <ListCardItem key={item.title} item={item} />})
                  }
            </section>
          </article>


        </section>
        <aside className="flex flex-col gap-4 min-w-2xs w-[25%] max-w-[35%]">
          <div className="flex flex-col gap-2 border-t-yellow-50 border-t-2 pt-2">
            <h2 className="text-2xl font-extrabold text-yellow-50">
              LATEST NEWS
            </h2>
            <ul className="flex flex-col gap-2">
              {
                asideItems.map( item => (<ArticleCard key={item.title} item={item} />))
              }
              
            </ul>
          </div>
        </aside>
      </section>
      <footer className="pt-12 bg-black text-white h-56">
        <div className="flex gap-36  mx-auto max-w-[1250px]  px-24 justify-around items-center ">
        <div className="-ml-10">
        <Image
                className="" 
                alt="logo"
                width={300}
                height={200}
                src={"/homepage-logo.svg"}
              />
        </div>
        <div className="flex-1">
          <ol className="uppercase *:border-b *:border-gray-600 ">
            <li><div className="flex gap-1"><ChevronRightIcon width={10}/><span>jobs / carrers</span></div></li>
            <li><div className="flex gap-1"><ChevronRightIcon width={10}/><span>Privacy policy</span></div></li>
            <li><div className="flex gap-1"><ChevronRightIcon width={10}/><span>editorial policy</span></div></li>
            <li><div className="flex gap-1"><ChevronRightIcon width={10}/><span>contact us</span></div></li>
            <li><div className="flex gap-1"><ChevronRightIcon width={10}/><span>privacy settings</span></div></li>
          </ol>
        </div>
        <div>
          <div className="flex gap-2">
               
          </div>
          <p className="font-bold text-lg">© 2025 Far Out Magazine</p>
        </div>
        </div>
        
      </footer>
    </main>
  );
}
