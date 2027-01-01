import CustomForm from "@/components/CustomForm";
import Loading from "@/components/Loading";
import NotFound from "@/pages/NotFound";
import { useContent } from "@/utils/content";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

/** A form from the dashboard on its own page, to share its link. */
const FormPage = () => {
  const { slug } = useParams();
  const content = useContent();
  const form = content?.forms.find((item) => item.slug === slug);

  useEffect(() => {
    if (form) document.title = `${form.title} - Nabil Chabab`;
  }, [form]);

  if (!content) return <Loading />;
  if (!form) return <NotFound />;
  return (
    <div className="mx-auto max-w-2xl px-4 pb-16 pt-28 sm:px-6">
      <h1 className="section-title text-center">{form.title}</h1>
      {form.intro && (
        <p className="mt-5 whitespace-pre-line text-center text-lg leading-relaxed text-muted-soft">
          {form.intro}
        </p>
      )}
      <div className="mt-10">
        <CustomForm form={form} />
      </div>
    </div>
  );
};

export default FormPage;
