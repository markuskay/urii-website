import Image from "next/image";
import Container from "@/components/ui/Container";
import Badge from "@/components/ui/Badge";

const PHOTOS = [
  {
    src: "/images/photos/workshop.jpg",
    alt: "URII field team in a language documentation workshop",
    caption: "A language documentation workshop with community language committee members.",
    span: "lg:col-span-3 lg:row-span-2",
    aspect: "aspect-[4/5] lg:aspect-auto lg:h-full",
  },
  {
    src: "/images/photos/schoolchildren.jpg",
    alt: "Schoolchildren at a URII-supported school in Niger State",
    caption: "Pupils at one of the schools URII supports in Rijau LGA.",
    span: "lg:col-span-3",
    aspect: "aspect-[16/10]",
  },
  {
    src: "/images/photos/group-outdoor.jpg",
    alt: "URII field team and community partners",
    caption: "The URII field team with community partners after a training session.",
    span: "lg:col-span-3",
    aspect: "aspect-[16/10]",
  },
];

export default function FieldNotes() {
  return (
    <section className="section section-deep">
      <Container reveal>
        <Badge word="In The Field" />
        <h2 className="text-3xl md:text-4xl max-w-xl mb-14">What this looks like on the ground.</h2>

        <div className="grid lg:grid-cols-6 gap-6">
          {PHOTOS.map((p) => (
            <div key={p.src} className={`index-card overflow-hidden ${p.span}`}>
              <div className={`relative w-full ${p.aspect} photo-graded`}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="p-5 text-sm text-[var(--ink-soft)] leading-relaxed">{p.caption}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
