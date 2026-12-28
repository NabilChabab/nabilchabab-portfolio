import { ScrollAnimation } from "@/components/ScrollAnimation";
import classImg from "@/assets/training/zero.webp";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

/** Short section on the home page that leads to /training. */
const TrainingTeaser = () => (
  <div className="section grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
    <ScrollAnimation from="left">
      <h2 className="section-title">I also teach</h2>
      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted-soft">
        Online classes for students and junior developers, one student at a
        time: the basics, real projects, exams and a first internship.
      </p>
      <Link to="/training" className="btn btn-primary mt-8">
        See the online classes
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
    </ScrollAnimation>
    <ScrollAnimation as="figure" from="right">
      <img
        src={classImg}
        alt="Illustration of a 1-to-1 online class"
        width={1280}
        height={800}
        loading="lazy"
        className="w-full rounded-2xl border border-hairline"
      />
      <figcaption className="mt-3 text-center text-sm text-muted">
        Example of a 1-to-1 class.
      </figcaption>
    </ScrollAnimation>
  </div>
);

export default TrainingTeaser;
