import { ScrollAnimation } from "@/components/ScrollAnimation";
import profileImg from "@/assets/me-512.webp";

const education = [
  ["2023 – 2025", "Software Development (Web & Mobile)", "YouCode · UM6P"],
  [
    "2021 – 2023",
    "Specialized Technician, Digital Development",
    "ISGI Khouribga",
  ],
  ["2019 – 2020", "Baccalaureate, Physical Sciences", "Morocco"],
];

const languages = [
  ["Arabic", "Native"],
  ["French", "B1"],
  ["English", "B1"],
];

const About = () => (
  <div className="section text-center">
    <ScrollAnimation as="h2" className="section-title">
      The chef
    </ScrollAnimation>
    <div className="mt-10 flex flex-col items-center">
      <ScrollAnimation from="zoom">
        <img
          src={profileImg}
          alt="Nabil Chabab"
          width={256}
          height={256}
          loading="lazy"
          className="h-56 w-56 rounded-full border border-hairline-strongest p-1.5 sm:h-64 sm:w-64"
        />
      </ScrollAnimation>
      <div>
        <ScrollAnimation className="mx-auto mt-10 max-w-2xl space-y-4 text-lg leading-relaxed text-muted-soft">
          <p>
            I&apos;m Nabil, a software engineer based in Morocco. I build a
            product from start to finish: the API, the web app, the mobile app,
            and the release.
          </p>
          <p>
            At Inventiv IT, I work on an ERP with Laravel and Vue.js. I have
            also taught web and mobile development online, which trained me to
            explain technical things in simple words.
          </p>
          <p>
            My recipe is simple: understand the problem first, keep the code
            clean, and test before serving.
          </p>
        </ScrollAnimation>

        <div className="mx-auto mt-14 grid max-w-4xl gap-12 sm:grid-cols-2">
          <ScrollAnimation from="left" id="education" className="scroll-mt-24">
            <h3 className="font-display text-3xl text-fg">Education</h3>
            <ul className="mt-4 space-y-4">
              {education.map(([years, degree, school]) => (
                <li key={degree}>
                  <p className="font-semibold text-fg">{degree}</p>
                  <p className="text-sm text-muted">
                    {school}, {years}
                  </p>
                </li>
              ))}
            </ul>
          </ScrollAnimation>
          <ScrollAnimation from="right" id="languages" className="scroll-mt-24">
            <h3 className="font-display text-3xl text-fg">Languages</h3>
            <ul className="mt-4 space-y-4">
              {languages.map(([name, level]) => (
                <li key={name}>
                  <p className="font-semibold text-fg">{name}</p>
                  <p className="text-sm text-muted">{level}</p>
                </li>
              ))}
            </ul>
          </ScrollAnimation>
        </div>
      </div>
    </div>
  </div>
);

export default About;
