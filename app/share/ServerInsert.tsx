"use server";
import { insertMessage } from "@/messageDb";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function Handledata(prevState: any, formData: FormData) {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;
  let error: string[] = [];

  if (!title || title.trim().length === 0) {
    error.push("Title cannot be null");
  }
  if (!content || content.trim().length === 0) {
    error.push("Content cannot be null");
  }

  if (error.length > 0) {
    return { error }; // return errors to client
  }

  await insertMessage({ title, content });
  revalidateTag("photo");
  redirect("/messages");
}
