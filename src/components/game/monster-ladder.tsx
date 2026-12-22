import Image from "next/image";
import { monsterImage, monsters } from "@/data/monsters";

export function MonsterLadder() {
  return (
    <div className="shell py-12">
      <h2 className="head text-head-lg">The whole ladder.</h2>
      <ol className="mt-8 grid grid-cols-4 gap-x-3 gap-y-6 sm:grid-cols-5 lg:grid-cols-8 xl:grid-cols-10">
        {monsters.map((name, i) => (
          <li key={name}>
            <span className="relative block aspect-square">
              <Image src={monsterImage(i + 1)} alt="" fill unoptimized className="object-contain" />
            </span>
            <span className="tnum mt-1 block text-center text-[0.9375rem] font-bold">
              {i + 1} {name}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
