import Link from "next/link";
import Breadcrumb from "../../../components/shared/breadcrumb/page";

export const metadata = {
  title: "Blog Taxi Niš - Saveti za Taxi Prevoz | Cool Taxi Niš",
  description: "Blog Taxi Niš - Saveti za taxi prevoz, informacije o cenama, aerodromima i destinacijama. Kako izabrati najbolji taksi u Nišu? Saznajte više! ☎ 19711",
  keywords: "taxi blog niš, taksi blog niš, putnički saveti niš, taxi informacije, kako pozvati taxi niš, aerodrom niš taxi, taxi cene niš, taksi prevoz saveti",
  openGraph: {
    title: "Blog Taxi Niš - Saveti za Taxi Prevoz | Cool Taxi",
    description: "Saveti za taxi prevoz, informacije o cenama, aerodromima i destinacijama. Kako izabrati najbolji taksi u Nišu? Saznajte više!",
    url: 'https://www.taxinis.rs/blog',
    type: 'website',
  },
};

const blogPosts = [
  {
    id: 1,
    title: "Kako izabrati najbolji taxi u Nišu - Vodič za putnike",
    excerpt: "Saveti za izbor pouzdanog taxi prevoznika u Nišu. Šta treba da obratite pažnju pri naručivanju taxi vožnje.",
    slug: "kako-izabrati-najbolji-taxi-nis",
    date: "2025-01-15",
    readTime: "3 min",
    category: "Saveti"
  },
  {
    id: 2,
    title: "Taxi do Beogradskog aerodroma - Kompletni vodič",
    excerpt: "Kompletni vodič za taxi prevoz od Niša do Beogradskog aerodroma. Cene, vreme putovanja i korisni saveti.",
    slug: "taxi-beogradski-aerodrom",
    date: "2025-01-10",
    readTime: "5 min",
    category: "Aerodromi"
  },
  {
    id: 3,
    title: "Najbolje banje u Srbiji - Taxi prevoz iz Niša",
    excerpt: "Pregled najpopularnijih banja u Srbiji i taxi prevoz iz Niša. Vrnjačka Banja, Sokobanja, Ribarska Banja i više.",
    slug: "najbolje-banje-srbija-taxi",
    date: "2025-01-05",
    readTime: "4 min",
    category: "Destinacije"
  },
  {
    id: 4,
    title: "Ekološki taxi prevoz - Zašto je važan",
    excerpt: "Zašto je važno birati ekološki taxi prevoz. Prednosti hibridnih i električnih vozila za životnu sredinu.",
    slug: "ekoloski-taxi-prevoz",
    date: "2025-01-01",
    readTime: "3 min",
    category: "Ekologija"
  }
];

export default function BlogPage() {
  return (
    <div>
      <Breadcrumb />
      <div className="bg-gradient-to-b from-mint to-white">
        <div className="container mx-auto px-4 pb-20 pt-10 lg:px-10 lg:pt-14">
          <div className="mx-auto max-w-3xl text-center">
            <p className="eyebrow">Saveti i vodiči</p>
            <h1 className="section-title !text-4xl lg:!text-6xl">
              Blog -{" "}
              <span className="text-cool-green-dark">Cool Taxi Niš</span>
            </h1>
            <p className="section-lead mx-auto">
              Korisne informacije o taxi prevozu, putnički saveti i sve što
              treba da znate o prevozu u Nišu i okolini.
            </p>
          </div>

          <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
            {blogPosts.map((post) => (
              <article
                key={post.id}
                className="card card-hover flex flex-col p-7"
              >
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-cool-green-dark">
                    {post.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    {new Date(post.date).toLocaleDateString("sr-RS")} •{" "}
                    {post.readTime}
                  </span>
                </div>

                <h2 className="text-xl font-bold text-ink">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="transition-colors hover:text-cool-green-dark"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 flex-1 text-gray-600">{post.excerpt}</p>

                <Link
                  href={`/blog/${post.slug}`}
                  className="mt-5 font-semibold text-cool-green-dark hover:underline"
                >
                  Pročitaj više →
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/" className="btn btn-secondary">
              Nazad na početnu
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
