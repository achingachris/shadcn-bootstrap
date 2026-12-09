import { Image } from "@/components/ui/image";
export default function Page() {
  return (
    <section>
      <div className="px-7 pt-11 pb-5" style={{ maxWidth: "40rem" }}>
        <p className="fg-3 small mb-2">June 12 · doors at 9</p>
        <h2 className="mb-3" style={{ fontSize: "clamp(2.5rem, 6vw, 4.5rem)", letterSpacing: "-0.05em", lineHeight: 0.95 }}>
          14 Moi Avenue, Nairobi
        </h2>
        <p className="mb-0" style={{ maxWidth: "32rem" }}>
          The hall is on the second floor. Lunch is in the courtyard. The nearest matatu stage is a three minute walk.
        </p>
      </div>
      <Image fluid src="/placeholder.svg" alt="The block around the studio on Moi Avenue" className="w-100 object-fit-cover bg-1" style={{ aspectRatio: "16 / 7", maxHeight: "22rem" }} />
    </section>
  );
}
