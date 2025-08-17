import { getDataById } from "@/messageDb";
import React from "react";

type PageProps = {
  params: {
    id: string;
  };
};
export default function page({ params }: PageProps) {
  const id = Number(params.id);
  const data = getDataById(id);
  return (
    <div className="w-[30%] h-[40%] text-xl m-auto text-white mt-20 flex flex-col items-center justify-center bg-neutral-600">
      <div>Title:{data.title}</div>
      <div>Content:{data.content}</div>
    </div>
  );
}
