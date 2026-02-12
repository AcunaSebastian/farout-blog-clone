import Image from "next/image";

interface Props {
    item: {
        title:string;
        content:string;
        last_update:string;
        category:string;
        image: string;
      }
}
export default function ListCardItem({item}:Props){


    return <div className="flex gap-4">
    <div className="flex items-center gap-2 min-h-48 min-w-42 overflow-hidden">
      <Image
        alt="news_image"
        width={150}
        height={150}
        className="object-cover object-center w-42 h-48 min-w-42 duration-500 ease-in-out hover:scale-110 hover:transition-all "
        src={item.image}
      /> </div>
      <div className="flex flex-col gap-1">
        <p className="font-light text-sm text-gray-600 uppercase">{item.category}</p>
        <h2 className="text-lg font-bold">{item.title}</h2>
        <p className="text-sm text-gray-500">{item.content}</p>
        <span className="flex-1"></span>
        <p className="text-sm text-gray-500 flex items-center gap-2">
          <span className="font-extrabold shrink-0 uppercase">{item.last_update}</span>
          <span className="flex-1 border-b border-gray-300 min-h-px" aria-hidden />
        </p>
      </div>

  </div>
}