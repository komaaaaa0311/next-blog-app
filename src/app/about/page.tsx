import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGamepad,
  faFilm,
  faFutbol,
  faLaptopCode,
} from "@fortawesome/free-solid-svg-icons";
import { about, hobbies } from "./content";
import s from "./page.module.css";

// public/images に同名の写真を置くとアイコンから切り替わる。
function panelImage(name: string) {
  for (const extension of ["webp", "jpg", "jpeg", "png"]) {
    const file = `${name}.${extension}`;
    if (existsSync(join(process.cwd(), "public", "images", file))) {
      return `/images/${file}`;
    }
  }
}

const icons = { game: faGamepad, movie: faFilm, soccer: faFutbol };
function Panel({
  title,
  children,
  icon,
  image,
}: {
  title: string;
  children: React.ReactNode;
  icon?: typeof faFilm;
  image?: string;
}) {
  return (
    <section id={title} className={s.panel}>
      <div className={s.panelBody}>
        {(image || icon) && (
          <div className={s.art}>
            {image ? (
              <div className={s.photo}>
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 900px) 100vw, 420px"
                />
              </div>
            ) : (
              icon && <FontAwesomeIcon icon={icon} />
            )}
          </div>
        )}
        <div className={s.copy}>
          <h2>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}
export default function About() {
  const workImage = panelImage("work");
  return (
    <main className={"comic-page " + s.sheet}>
      <h1 className="sr-only">Komaについて</h1>
      <div className={s.intro}>
        <div className={s.art}>
          <div className={s.photo}>
            <Image
              src="/images/avatar.png"
              alt="Komaのアバター"
              fill
              sizes="(max-width: 900px) 100vw, 570px"
              preload
            />
          </div>
        </div>
        <Panel title={about.intro.title}>
          <p>{about.intro.content[0]}</p>
        </Panel>
      </div>
      <div className={s.pair}>
        <Panel title={about.blog.title}>
          <p>{about.blog.content[0]}</p>
        </Panel>
        <Panel title={about.profile.title}>
          <ul>
            <li>{about.profile.content[0]}</li>
            <li>{about.profile.content[1]}</li>
            <li>{about.profile.content[2]}</li>
            <li>{about.profile.content[3]}</li>
          </ul>
        </Panel>
      </div>
      <div className={s.hobbies}>
        {hobbies.map((h) => (
          <Panel
            key={h.title}
            title={h.title}
            icon={icons[h.image]}
            image={panelImage(h.image)}
          >
            <p>{h.text}</p>
          </Panel>
        ))}
      </div>
      <div className={s.pair}>
        <Panel title={about.coding.title}>
          <p>{about.coding.content[0]}</p>
        </Panel>
        <Panel title={about.skills.title}>
          <ul className={s.tags}>
            {about.skills.tags.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <p>{about.skills.content[0]}</p>
        </Panel>
      </div>
      <div className={s.work}>
        <Panel title={about.work.title}>
          <p>{about.work.content[0]}</p>
        </Panel>
        <div className={s.art}>
            {workImage ? (
              <div className={s.photo}>
                <Image
                  src={workImage}
                  alt="制作物のプレビュー"
                  fill
                  sizes="(max-width: 900px) 100vw, 500px"
                />
              </div>
            ) : (
              <FontAwesomeIcon icon={faLaptopCode} />
            )}
        </div>
      </div>
      <div className={s.goal}>
        <Panel title={about.goal.title}>
          <p>{about.goal.content[0]}</p>
        </Panel>
        <a
          className="amecomi-button"
          href="https://komaaaaa0311.github.io/koma-portfolio/"
          target="_blank"
          rel="noreferrer"
        >
          Portfolioを見る
        </a>
      </div>
    </main>
  );
}
