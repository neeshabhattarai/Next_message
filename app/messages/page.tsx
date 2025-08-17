import React from "react";
import { unstable_cache, unstable_noStore } from "next/cache";
import { getCount, getData } from "@/messageDb";
import Link from "next/link";
//caching in external
// const message = await fetch("http://localhost:5000/message", {
//     // next: {
//     //   //   revalidate: 5,
//     // //   tags: ["msg"],
//     // },
//   });

//caching using next
// export const revalidate = 5;
// export const dynamic = "force-dynamic";

export default async function page() {
  //   unstable_noStore();
  // const message = await fetch("http://localhost:5000/message");
  const message = await getData();
  const count = getCount();
  console.log(count);
  console.log(message);
  // let data;
  // if (message.ok) {
  //   data = await message.json();
  // }
  // console.log(data);
  if (!message || message.length == 0) {
    return <div>No data found </div>;
  }
  return (
    <div className="w-[45%] m-auto mt-20 text-white flex flex-col gap-5">
      <div className="text-2xl  text-left ">Important Messages</div>

      <div className="border-b-1 border-white pb-5">
        {count?.count} message found
      </div>
      <div className="flex flex-col gap-5">
        {message?.map((val: { id: number; title: string }) => (
          <Link href={`/details/${val.id}`}>
            <div className="w-[100%] py-2 px-4 bg-neutral-800 rounded text-white">
              {val.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
