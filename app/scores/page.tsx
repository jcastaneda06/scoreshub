"use client";

import { AppContext } from "@/config/config-provider";
import { FileObject } from "@/types/file-object";
import { useQuery } from "@tanstack/react-query";
import { Music } from "lucide-react";
import { FC, useContext } from "react";

const Scores: FC = () => {
  const session = useContext(AppContext);
  const id = session?.session?.user.id;
  const scoresQuery = useQuery<{ data: FileObject[]; error: null }>({
    queryKey: ["getScores", id],
    queryFn: async () => {
      const res = await fetch(`/api/scores/${id}`);
      if (!res.ok) {
        throw new Error("Failed to fetch scores");
      }
      return (await res.json()) as { data: FileObject[]; error: null };
    },
    enabled: !!id,
  });

  const data = scoresQuery.data;

  console.log(data);
  return (
    <div className="flex flex-col">
      <div className="flex gap-4">
        {scoresQuery.data?.data.map((o) => (
          <div
            className="flex justify-center overflow-hidden  gap-4 items-center border rounded-md shadow-md p-2"
            key={o.id}
          >
            <div className="bg-gray-100 p-2 rounded-full">
              <Music />
            </div>
            <p className="text-xs w-40 truncate text-ellipsis">{o.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

Scores.displayName = "Scores";
export default Scores;
