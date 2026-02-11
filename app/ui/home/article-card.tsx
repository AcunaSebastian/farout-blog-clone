import Image from "next/image"

interface Props {
    item: {
        image:string
    underImage:string
    title:string
    content: string
    last_update: string
    }
    
}
export default function ArticleCard ({item}: Props) {

    return <article className="flex flex-col gap-2">
    <header className="flex items-center gap-2 min-h-48 overflow-hidden">
    <Image
      alt="news_image"
      width={500}
      height={250}
      className="object-cover w-full h-full duration-500 ease-in-out hover:scale-110 hover:transition-all "
      src={item.image}
    />
      
      </header> 
      <section>
        <p className="uppercase text-gray-600 font-medium"> {item.underImage}</p>
        <h3 className="text-lg font-extrabold">
        {item.title}
        </h3>
        <p className="text-sm text-gray-500">
          {item.content}
        </p>
      </section>
      <footer className="pt-2">
        <p className="text-sm text-gray-500 flex items-center gap-2 pb-2">
          <span className="font-extrabold shrink-0 uppercase">{item.last_update}</span>
          <span className="flex-1 border-b border-gray-300 min-h-px" aria-hidden />
        </p>
      </footer>
    </article>;

}


