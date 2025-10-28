import Link from "next/link";
import Image from "next/image";
import mainImage from "@/public/visually_impaired_wearable_image.png"

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        Smart Wearable Transaction for the Visually Impaired
        <div>
          <Image width={200} height={200} src={mainImage} alt="img" className="rounded-4xl"/>
        </div>
        <div className="bg-white text-black p-4 rounded-xl">
          <Link href={"\dashboard"}>Move to Simulation </Link>
        </div>
      </main>
    </div>
  );
}
