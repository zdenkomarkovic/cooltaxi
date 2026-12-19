import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

const blogPosts = [
  {
    slug: "taxi-aerodrom-nis-konstantin-veliki",
    title: "Taxi do aerodroma Niš (Konstantin Veliki) - Kako se naručuje",
    excerpt: "Taxi do aerodroma Konstantin Veliki u Nišu: koliko traje vožnja, kako naručiti taxi u svako doba i šta je uključeno u cenu.",
    content: `
      <p>Aerodrom <strong>Konstantin Veliki</strong> je udaljen oko 5 km od centra Niša, a <strong>taxi do aerodroma Niš</strong> traje otprilike 10 do 15 minuta, zavisno od saobraćaja. Evo kako da bez stresa stignete na let ili sačekate goste.</p>

      <h2>Kako naručiti taxi do aerodroma u Nišu</h2>
      <p>Pozovite <strong>19711</strong> ili jedan od mobilnih brojeva: 065/97 197 11 (MTS, Viber), 069/197 11 11 (Yettel) ili 060/32 197 11 (A1). <strong>Cool Taxi Niš</strong> radi 24 sata dnevno, pa se vožnja može naručiti i za rane jutarnje i kasne večernje letove.</p>

      <h2>Koliko košta taxi do aerodroma</h2>
      <p>Vožnja do aerodroma se obračunava po taksimetru: <strong>start 190 RSD i 70 RSD po kilometru</strong>. Prtljag se ne naplaćuje. Aktuelne cene za sve relacije pogledajte u <a href="/cenovnik">cenovniku</a>.</p>

      <h2>Saveti za putnike</h2>
      <ul>
        <li>Naručite taxi unapred ako imate rani let, da bi vozilo bilo spremno u dogovoreno vreme.</li>
        <li>Plaćanje je moguće gotovinom, karticom i preko računa za firme.</li>
        <li>U vozilima je dostupan Wi-Fi, a ljubimci su dobrodošli.</li>
      </ul>

      <h2>Taxi iz aerodroma Niš do drugih gradova</h2>
      <p>Iz aerodroma možete direktno nastaviti do Beograda, Vrnjačke Banje, Sokobanje, Zlatibora ili Kopaonika. Pogledajte sve <a href="/destinacije">taxi destinacije iz Niša</a> ili stranicu <a href="/destinacije/aerodrom-nis">taxi aerodrom Niš</a>.</p>
    `,
    date: "2026-12-19",
    readTime: "3 min",
    category: "Aerodromi",
    image: "/cool_logo.png"
  },
  {
    slug: "taxi-nis-skoplje-sofija",
    title: "Taxi Niš - Skoplje i Sofija: prevoz preko granice",
    excerpt: "Taxi iz Niša do Skoplja i Sofije: koliko traje putovanje, koja dokumenta su potrebna i kako rezervisati prevoz od vrata do vrata.",
    content: `
      <p>Putujete u Severnu Makedoniju ili Bugarsku? <strong>Taxi iz Niša do Skoplja i Sofije</strong> je udobna alternativa autobusu i vozu, bez presedanja i bez čekanja na polazak.</p>

      <h2>Taxi Niš - Skoplje</h2>
      <p>Put do Skoplja je dug oko 215 km, a vožnja traje otprilike <strong>2h 45min do 3h 30min</strong>, uz zadržavanje na graničnom prelazu. Prevoz je moguć do centra grada i do skopskog aerodroma. Više informacija na stranici <a href="/destinacije/skoplje">taxi Niš - Skoplje</a>.</p>

      <h2>Taxi Niš - Sofija</h2>
      <p>Do Sofije ima oko 160 km, a putovanje traje oko <strong>2h 30min do 3h</strong>, takođe uz granični prelaz. Vozimo i do centra i do aerodroma u Sofiji. Detalji su na stranici <a href="/destinacije/sofija">taxi Niš - Sofija</a>.</p>

      <h2>Šta vam je potrebno za putovanje</h2>
      <ul>
        <li>Važeća putna isprava za sve putnike u vozilu.</li>
        <li>Rezervacija unapred, da bismo uskladili polazak i dolazak.</li>
        <li>Ponesite dokumenta za decu, ako putuju sa vama.</li>
      </ul>

      <h2>Cena i rezervacija</h2>
      <p>Cene za Skoplje i Sofiju su fiksne i nalaze se u <a href="/cenovnik">cenovniku</a>, bez doplate za prtljag. Rezervišite pozivom na <strong>19711</strong> ili 065/97 197 11 (Viber), 24 sata dnevno.</p>
    `,
    date: "2026-12-19",
    readTime: "4 min",
    category: "Destinacije",
    image: "/cool_logo.png"
  },
  {
    slug: "cenovnik-taxi-nis-kako-se-racuna-cena",
    title: "Koliko košta taxi u Nišu - Kako se računa cena vožnje",
    excerpt: "Kako se obračunava cena taksija u Nišu: start 190 RSD, 70 RSD po kilometru, čekanje i fiksne cene za vožnje van grada.",
    content: `
      <p>Pitanje <strong>koliko košta taxi u Nišu</strong> ima jednostavan odgovor, jer <strong>Cool Taxi Niš</strong> ima jasnu tarifu bez skrivenih troškova.</p>

      <h2>Cena vožnje po gradu</h2>
      <ul>
        <li><strong>Start vožnje:</strong> 190 RSD</li>
        <li><strong>Cena po kilometru:</strong> 70 RSD</li>
        <li><strong>Čekanje:</strong> 900 RSD po satu</li>
        <li><strong>Prtljag:</strong> 0 RSD, ne naplaćuje se</li>
      </ul>
      <p>Cena se računa taksimetrom, pa tačno vidite koliko plaćate tokom cele vožnje.</p>

      <h2>Fiksne cene van grada</h2>
      <p>Za duže relacije, kao što su Beograd, Skoplje, Sofija, Vrnjačka Banja, Sokobanja, Zlatibor i Kopaonik, važe unapred utvrđene cene. Tako cenu znate pre polaska. Kompletan spisak je u <a href="/cenovnik">cenovniku</a>.</p>

      <h2>Kako platiti</h2>
      <p>U vozilima je moguće plaćanje karticom, a firme mogu plaćati i preko računa. Ako vam treba vožnja, pozovite <strong>19711</strong> ili pošaljite poruku na Viber 065/97 197 11.</p>

      <h2>Kako dobiti povoljniju vožnju</h2>
      <p>Najbolje je da za duže vožnje unapred rezervišete prevoz i da navedete tačnu adresu polaska i dolaska, da bi se izbeglo nepotrebno čekanje. Pogledajte i <a href="/destinacije">destinacije iz Niša</a>.</p>
    `,
    date: "2026-12-19",
    readTime: "3 min",
    category: "Saveti",
    image: "/cool_logo.png"
  },
  {
    slug: "kako-izabrati-najbolji-taxi-nis",
    title: "Kako izabrati najbolji taxi u Nišu - Vodič za putnike",
    excerpt: "Saveti za izbor pouzdanog taxi prevoznika u Nišu. Šta treba da obratite pažnju pri naručivanju taxi vožnje.",
    content: `
      <p>Kada vam je potreban <strong>taxi u Nišu</strong>, važno je da znate kako da izaberete najbolju opciju. <strong>Cool Taxi Niš</strong> je <strong>prvi taxi</strong> koji stiže na poziv i garantuje kvalitetnu uslugu.</p>
      
      <h2>Šta treba da obratite pažnju pri izboru taxi prevoznika?</h2>
      
      <h3>1. Licenca i registracija</h3>
      <p>Uvek proverite da li taxi prevoznik ima validnu licencu. <strong>Cool Taxi Niš</strong> je potpuno legalno registrovan i svi naši vozači imaju potrebne dozvole.</p>
      
      <h3>2. Cene i transparentnost</h3>
      <p>Transparentne cene su ključne. <strong>Cool Taxi Niš</strong> ima jasan cenovnik bez skrivenih troškova.</p>
      
      <h3>3. Vozila i komfor</h3>
      <p>Naša flota se sastoji od hibridnih i električnih vozila novije proizvodnje. <strong>Cool Taxi Niš</strong> garantuje udobnu i sigurnu vožnju.</p>
      
      <h3>4. Dostupnost 24/7</h3>
      <p>Bez obzira na doba dana, <strong>Cool Taxi Niš</strong> je uvek dostupan. Pozovite nas na 19711 ili 065/97 197 11.</p>
      
      <h2>Zašto izabrati Cool Taxi Niš?</h2>
      <ul>
        <li><strong>Prvi taxi</strong> koji stiže na poziv</li>
        <li>Licencirani i iskusni vozači</li>
        <li>Hibridna i električna vozila</li>
        <li>Transparentne <strong>taxi cene</strong></li>
        <li>Dostupnost 24/7</li>
        <li>Besplatan prtljag</li>
      </ul>
      
      <p>Kada vam je potreban <strong>taksi Niš</strong>, <strong>Cool Taxi Niš</strong> je vaš pouzdan partner. Naša misija je da pružimo najbolji <strong>taxi prevoz u Nišu</strong> uz vrhunsku uslugu i sigurnost.</p>
    `,
    date: "2025-01-15",
    readTime: "3 min",
    category: "Saveti",
    image: "/cool_logo.png"
  },
  {
    slug: "taxi-beogradski-aerodrom",
    title: "Taxi do Beogradskog aerodroma - Kompletni vodič",
    excerpt: "Kompletni vodič za taxi prevoz od Niša do Beogradskog aerodroma. Cene, vreme putovanja i korisni saveti.",
    content: `
      <p>Planirate putovanje i treba vam <strong>taxi do Beogradskog aerodroma</strong>? <strong>Cool Taxi Niš</strong> nudi pouzdan i udoban prevoz do svih aerodroma u regionu.</p>
      
      <h2>Taxi prevoz od Niša do Beogradskog aerodroma</h2>
      
      <h3>Cena vožnje</h3>
      <p><strong>Cool Taxi Niš</strong> nudi konkurentnu cenu za prevoz od Niša do Beogradskog aerodroma. Ova cena uključuje sve troškove bez dodatnih naplata.</p>
      
      <h3>Vreme putovanja</h3>
      <p>Putovanje od Niša do Beogradskog aerodroma traje približno 2-2.5 sata, zavisno od saobraćajnih uslova. Naši iskusni vozači poznaju najbolje rute.</p>
      
      <h3>Rezervacija unapred</h3>
      <p>Za <strong>taxi do aerodroma</strong> preporučujemo rezervaciju unapred, posebno za rane jutarnje letove. <strong>Cool Taxi Niš</strong> garantuje tačnost i pouzdanost.</p>
      
      <h2>Prednosti Cool Taxi Niš za aerodromski prevoz</h2>
      <ul>
        <li>Hibridna vozila za udobnu vožnju</li>
        <li>Besplatan prtljag</li>
        <li>GPS praćenje putovanja</li>
        <li>Profesionalni vozači</li>
        <li>Fiksna cena bez skrivenih troškova</li>
      </ul>
      
      <h3>Kontakt za rezervaciju</h3>
      <p>Pozovite <strong>Cool Taxi Niš</strong> na:</p>
      <ul>
        <li>19711</li>
        <li>065/97 197 11</li>
        <li>069/197 11 11</li>
        <li>060/32 197 11</li>
      </ul>
      
      <p><strong>Cool Taxi Niš</strong> je vaš pouzdan partner za <strong>taxi prevoz do aerodroma</strong>. Naša misija je da vaše putovanje bude udobno, sigurno i bez stresa.</p>
    `,
    date: "2025-01-10",
    readTime: "5 min",
    category: "Aerodromi",
    image: "/cool_logo.png"
  },
  {
    slug: "najbolje-banje-srbija-taxi",
    title: "Najbolje banje u Srbiji - Taxi prevoz iz Niša",
    excerpt: "Pregled najpopularnijih banja u Srbiji i taxi prevoz iz Niša. Vrnjačka Banja, Sokobanja, Ribarska Banja i više.",
    content: `
      <p>Tražite <strong>taxi do banja</strong> iz Niša? <strong>Cool Taxi Niš</strong> nudi pouzdan prevoz do svih banja u Srbiji. Naša hibridna vozila će vas odvesti udobno i ekološki odgovorno.</p>
      
      <h2>Najpopularnije banje u Srbiji - Taxi prevoz iz Niša</h2>
      
      <h3>Vrnjačka Banja</h3>
      <p><strong>Taxi do Vrnjačke Banje</strong> iz Niša. Vrnjačka Banja je najstarija i najpoznatija banja u Srbiji, idealna za oporavak i relaksaciju.</p>
      
      <h3>Sokobanja</h3>
      <p><strong>Taxi do Sokobanje</strong> iz Niša. Sokobanja je poznata po lekovitim izvorima i prelepom okruženju.</p>
      
      <h3>Ribarska Banja</h3>
      <p><strong>Taxi do Ribarske Banje</strong> iz Niša. Ova banja je idealna za porodične odmore i lečenje.</p>
      
      <h3>Prolom Banja</h3>
      <p><strong>Taxi do Prolom Banje</strong> iz Niša. Prolom Banja je poznata po lekovitim vodama i čistom vazduhu.</p>
      
      <h2>Prednosti taxi prevoznika do banja</h2>
      <ul>
        <li>Direktan prevoz od kuće do banje</li>
        <li>Udobna hibridna vozila</li>
        <li>Besplatan prtljag</li>
        <li>Fiksne cene bez skrivenih troškova</li>
        <li>Profesionalni vozači</li>
      </ul>
      
      <h3>Rezervacija taxi prevoznika do banja</h3>
      <p>Za <strong>taxi prevoz do banja</strong> preporučujemo rezervaciju unapred. <strong>Cool Taxi Niš</strong> garantuje tačnost i pouzdanost.</p>
      
      <p>Kontaktirajte <strong>Cool Taxi Niš</strong> za <strong>taxi do banja</strong>:</p>
      <ul>
        <li>19711</li>
        <li>065/97 197 11</li>
        <li>069/197 11 11</li>
      </ul>
      
      <p><strong>Cool Taxi Niš</strong> je vaš pouzdan partner za <strong>taxi prevoz do banja</strong> u Srbiji. Naša misija je da vaše putovanje bude udobno i prijatno.</p>
    `,
    date: "2025-01-05",
    readTime: "4 min",
    category: "Destinacije",
    image: "/cool_logo.png"
  },
  {
    slug: "ekoloski-taxi-prevoz",
    title: "Ekološki taxi prevoz - Zašto je važan",
    excerpt: "Zašto je važno birati ekološki taxi prevoz. Prednosti hibridnih i električnih vozila za životnu sredinu.",
    content: `
      <p>U današnje vreme, <strong>ekološki taxi prevoz</strong> postaje sve važniji. <strong>Cool Taxi Niš</strong> je pionir u uvođenju hibridnih i električnih vozila u Nišu.</p>
      
      <h2>Zašto je ekološki taxi prevoz važan?</h2>
      
      <h3>Zaštita životne sredine</h3>
      <p>Hibridna i električna vozila smanjuju emisiju štetnih gasova. <strong>Cool Taxi Niš</strong> aktivno doprinosi čistijem vazduhu u Nišu.</p>
      
      <h3>Ušteda energije</h3>
      <p>Naša hibridna vozila troše manje goriva, što znači manju potrošnju resursa i niže troškove.</p>
      
      <h3>Tišina i komfor</h3>
      <p>Električna vozila su tiša od konvencionalnih, što omogućava prijatniju vožnju kroz grad.</p>
      
      <h2>Prednosti hibridnih vozila Cool Taxi Niš</h2>
      <ul>
        <li>Smanjena emisija CO2</li>
        <li>Niži troškovi održavanja</li>
        <li>Tiša vožnja</li>
        <li>Bolja efikasnost goriva</li>
        <li>Moderan dizajn</li>
      </ul>
      
      <h3>Naša posvećenost ekologiji</h3>
      <p><strong>Cool Taxi Niš</strong> je prva taxi firma u Nišu koja je uvela hibridna vozila. Naša misija je da budemo ekološki odgovorni i da doprinosimo boljem kvalitetu života.</p>
      
      <h2>Kako možete doprineti?</h2>
      <p>Biranjem <strong>Cool Taxi Niš</strong> za vaše vožnje, aktivno doprinosite zaštiti životne sredine. Naša hibridna vozila su dostupna 24/7.</p>
      
      <h3>Kontakt za ekološki taxi prevoz</h3>
      <p>Pozovite <strong>Cool Taxi Niš</strong> za <strong>ekološki taxi prevoz</strong>:</p>
      <ul>
        <li>19711</li>
        <li>065/97 197 11</li>
        <li>069/197 11 11</li>
      </ul>
      
      <p><strong>Cool Taxi Niš</strong> - vaš partner za <strong>ekološki taxi prevoz</strong> u Nišu. Zajedno čuvamo našu planetu!</p>
    `,
    date: "2025-01-01",
    readTime: "3 min",
    category: "Ekologija",
    image: "/cool_logo.png"
  }
];

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return {
      title: "Blog post nije pronađen | Cool Taxi Niš",
    };
  }

  return {
    title: `${post.title} | Cool Taxi Niš Blog`,
    description: post.excerpt,
    alternates: {
      canonical: `https://www.taxinis.rs/blog/${post.slug}`,
    },
    keywords: `cool taxi niš, taxi niš, taksi niš, prvi taxi, prvi taksi, taxi prevoz niš, taxi cene niš, taxi aerodrom niš, taxi banje niš, ekološki taxi niš, blog taxi niš, putnički saveti niš`,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `https://www.taxinis.rs/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.date,
      authors: ['Cool Taxi Niš'],
      images: [
        {
          url: `https://www.taxinis.rs${post.image}`,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  return (
    <>
      {/* Article Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": post.title,
            "description": post.excerpt,
            "image": `https://www.taxinis.rs${post.image}`,
            "datePublished": post.date,
            "dateModified": post.date,
            "author": {
              "@type": "Organization",
              "name": "Cool Taxi Niš"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Cool Taxi Niš",
              "logo": {
                "@type": "ImageObject",
                "url": "https://www.taxinis.rs/logo.png"
              }
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": `https://www.taxinis.rs/blog/${post.slug}`
            }
          })
        }}
      />

      <div className="container mx-auto px-4 pb-20 pt-24 lg:px-10 lg:pt-28">
        <div className="mx-auto max-w-3xl">
          <nav className="mb-8">
            <Link
              href="/blog"
              className="font-semibold text-cool-green-dark hover:underline"
            >
              ← Nazad na blog
            </Link>
          </nav>

          <article>
            <header className="mb-10">
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-mint px-3 py-1 text-sm font-semibold text-cool-green-dark">
                  {post.category}
                </span>
                <span className="text-sm text-gray-500">
                  {new Date(post.date).toLocaleDateString("sr-RS")} •{" "}
                  {post.readTime}
                </span>
              </div>

              <h1 className="text-3xl font-bold tracking-tight text-ink lg:text-5xl">
                {post.title}
              </h1>

              <p className="mt-5 text-xl leading-relaxed text-gray-600">
                {post.excerpt}
              </p>
            </header>

            <div className="article mb-14">
              <div dangerouslySetInnerHTML={{ __html: post.content }} />
            </div>

            <div className="mb-14 rounded-3xl bg-gradient-to-br from-cool-green-dark to-emerald-950 p-8 text-center text-white shadow-soft">
              <p className="text-2xl font-bold">Treba vam taxi u Nišu?</p>
              <a
                href="tel:19711"
                className="btn mt-5 bg-white text-xl text-cool-green-dark hover:bg-green-50"
              >
                Pozovi 19711
              </a>
            </div>

            <div className="border-t border-gray-100 pt-10">
              <h2 className="mb-6 text-2xl font-bold text-ink">
                Srodni članci
              </h2>
              <div className="grid gap-5 md:grid-cols-3">
                {relatedPosts.map((relatedPost) => (
                  <Link
                    key={relatedPost.slug}
                    href={`/blog/${relatedPost.slug}`}
                    className="card card-hover block p-5"
                  >
                    <span className="rounded-full bg-mint px-2.5 py-1 text-xs font-semibold text-cool-green-dark">
                      {relatedPost.category}
                    </span>
                    <h3 className="mt-3 text-lg font-semibold text-ink">
                      {relatedPost.title}
                    </h3>
                    <p className="mt-2 text-sm text-gray-600">
                      {relatedPost.excerpt}
                    </p>
                    <span className="mt-3 inline-block text-sm font-semibold text-cool-green-dark">
                      Pročitaj više →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </>
  );
}
