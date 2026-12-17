import { lamps } from "@/data/lamps";
import LampCard from "@/components/LampCard";

export default function Home() {
  return (
    <main className="flex-1 bg-white p-8">
      <ul className="mx-auto grid max-w-2xl gap-3">
        {lamps.map((lamp) => (
          <li key={lamp.id}>
            <LampCard lamp={lamp} />
          </li>
        ))}
      </ul>
    </main>
  );
}
