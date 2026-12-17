import {
  Card,
  CardHeader,
  CardContent,
} from "@/components/ui/card";
import CategoryFaq from "./CategoryFaq";
import home from "../../../../reactedge/frenchtutor/contracts/categoryfaq/categories/home.json";
import lessons from "../../../../reactedge/frenchtutor/contracts/categoryfaq/categories/lessons.json";
import contact from "../../../../reactedge/frenchtutor/contracts/categoryfaq/categories/contact.json";
import culture from "../../../../reactedge/frenchtutor/contracts/categoryfaq/categories/culture.json";
import "./faq.css"

const questions = { home, lessons, contact, culture };

interface FaqProps {
  title: string;
  description: string;
  entityId: keyof typeof questions;
}

export default function Faq({ title, description, entityId }: FaqProps) {
  return (
    <section
      aria-labelledby="faq-title"
      className="bg-background text-foreground"
    >
      <Card className="mx-auto max-w-6xl border-0 bg-transparent py-12 shadow-none ring-0 md:py-16">
        <CardHeader className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-widest text-accent">
            Frequently Asked Questions
          </p>

          <h2
            id="faq-title"
            className="font-serif text-4xl text-primary md:text-5xl"
          >
            {title}
          </h2>

          <p className="text-lg text-muted-foreground">{description}</p>
        </CardHeader>

        <CardContent>
          <CategoryFaq key={entityId} questions={questions[entityId]} />
        </CardContent>
      </Card>
    </section>
  );
}
