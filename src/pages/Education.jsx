import collegeImg from "@/assets/education/school.jpg";
import schoolImg from "@/assets/education/school_img.jpg";
import { AosText, ScrollAnimation } from "@/components/ScrollAnimation";
import {
  Award,
  BookOpen,
  Calendar,
  FileText,
  GraduationCap,
  MapPin,
} from "lucide-react";

const educationData = [
  {
    id: 1,
    school: "YouCode · UM6P",
    location: "Morocco",
    duration: "2023 – 2025",
    degree: "Full-Stack Developer",
    grade: "Professional training",
    image: collegeImg,
    coursework: [
      "Laravel",
      "Vue.js",
      "Flutter",
      "Spring Boot",
      "Agile",
      "Docker",
      "CI/CD",
      "Databases",
    ],
    description:
      "Intensive full-stack program focused on modern web and mobile development, collaborative projects, and industry best practices with YouCode at Mohammed VI Polytechnic University.",
  },
  {
    id: 2,
    school: "ISGI Khouribga",
    location: "Khouribga, Morocco",
    duration: "2021 – 2023",
    degree: "Specialized Technician — Digital Development",
    grade: "Diploma",
    image: schoolImg,
    coursework: [
      "Web Development",
      "Mobile Development",
      "Databases",
      "Software Engineering",
    ],
    description:
      "Specialized technician diploma in digital development, building a solid foundation in software engineering, web technologies, and project delivery.",
  },
  {
    id: 3,
    school: "Baccalauréat",
    location: "Morocco",
    duration: "2019 – 2020",
    degree: "Baccalauréat — Physical Sciences",
    grade: "High school diploma",
    image: schoolImg,
    subjects: ["Physics", "Chemistry", "Mathematics", "Sciences"],
    description:
      "Scientific baccalaureate with a focus on physical sciences, strengthening analytical and problem-solving skills.",
  },
];

const Education = () => {
  return (
    <div className="min-h-[80vh] pt-24 px-4 max-w-6xl mx-auto pb-24">
      <AosText as="div" className="flex items-center gap-3 mb-12">
        <GraduationCap className="w-8 h-8" />
        <h2 className="text-4xl font-bold gradient-text">Education</h2>
      </AosText>

      <div className="space-y-12">
        {educationData.map((edu, index) => (
          <ScrollAnimation key={edu.id} delay={index * 80}>
            <div className="relative bg-panel rounded-xl overflow-hidden backdrop-blur-sm hover:bg-panel-hover transition-all border border-hairline-soft">
              <AosText
                as="div"
                delay={40}
                className="absolute top-0 right-0 bg-ghost backdrop-blur-sm px-4 py-2 rounded-bl-xl flex items-center gap-2 z-10"
              >
                <Calendar className="w-4 h-4 text-muted-soft" />
                <span className="text-muted-soft">{edu.duration}</span>
              </AosText>

              <div className="grid md:grid-cols-[350px,1fr]">
                <div className="relative h-96 md:h-full">
                  <img
                    src={edu.image}
                    alt={edu.school}
                    loading="lazy"
                    width={350}
                    height={400}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end">
                    <div className="p-6">
                      <AosText
                        as="h3"
                        delay={60}
                        className="text-xl font-bold mb-2 text-white"
                      >
                        {edu.school}
                      </AosText>
                      <AosText
                        as="div"
                        delay={100}
                        className="flex items-center gap-2 text-gray-300 mb-1"
                      >
                        <MapPin className="w-4 h-4" />
                        <span>{edu.location}</span>
                      </AosText>
                      <AosText
                        as="div"
                        delay={140}
                        className="flex items-center gap-2 text-gray-300"
                      >
                        <Award className="w-4 h-4" />
                        <span>{edu.grade}</span>
                      </AosText>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <AosText
                    as="div"
                    delay={80}
                    className="flex items-center gap-2 mb-4"
                  >
                    <BookOpen className="w-5 h-5 text-muted" />
                    <h4 className="text-lg font-semibold text-fg">{edu.degree}</h4>
                  </AosText>

                  <AosText
                    as="div"
                    delay={120}
                    className="flex items-start gap-2 text-muted-soft mb-6"
                  >
                    <FileText className="w-5 h-5 mt-1 flex-shrink-0" />
                    <p className="text-sm leading-relaxed">{edu.description}</p>
                  </AosText>

                  {edu.coursework && (
                    <div className="mb-6 flex flex-wrap gap-2">
                      {edu.coursework.map((course, i) => (
                        <AosText
                          as="span"
                          key={course}
                          delay={160 + i * 40}
                          animation="zoom-in"
                          className="px-3 py-1 bg-ghost rounded-full text-sm"
                        >
                          {course}
                        </AosText>
                      ))}
                    </div>
                  )}

                  {edu.subjects && (
                    <div className="mb-6 flex flex-wrap gap-2">
                      {edu.subjects.map((subject, i) => (
                        <AosText
                          as="span"
                          key={subject}
                          delay={160 + i * 40}
                          animation="zoom-in"
                          className="px-3 py-1 bg-ghost rounded-full text-sm"
                        >
                          {subject}
                        </AosText>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  );
};

export default Education;
