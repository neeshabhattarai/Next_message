"use client";

import React from "react";
import { Handledata } from "./ServerInsert";
import { useFormState } from "react-dom";

export default function Page() {
  const [state, formAction] = useFormState(Handledata, { error: [] });

  return (
    <form
      className="w-[40%] mt-30 m-auto text-white flex flex-col gap-5 justify-center"
      action={formAction}
    >
      <label>Title</label>
      <input
        type="text"
        name="title"
        className="bg-neutral-700 rounded px-2 py-1"
      />
      <label>Content</label>
      <input
        type="text"
        name="content"
        className="bg-neutral-700 rounded px-2 py-1"
      />
      <button className="py-1 px-2 bg-blue-950 h-fit w-fit self-center rounded">
        Submit
      </button>

      {state.error.length > 0 && (
        <ul className="text-red-400">
          {state.error.map((val: string, idx: number) => (
            <li key={idx}>{val}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
