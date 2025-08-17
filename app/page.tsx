import { getData } from "@/messageDb";
import Link from "next/link";

export default async function Home() {
  const message = await getData();
  if (!message || message.length == 0) {
    return <div>No data found </div>;
  }

  return (
    <div className="w-[100%] m-auto text-white text-center mt-20">
      <div className="text-xl mb-8">Total Message </div>
      <div className="flex flex-col gap-5 items-center ">
        {message?.map((val: { id: number; title: string }) => (
          <Link href={`/details/${val.id}`}>
            <div className=" py-2 px-4 bg-neutral-800 rounded text-white">
              {val.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
