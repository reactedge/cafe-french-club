import CategoryFaqClient from "./CategoryFaqClient";
import home from "@/app/reactedge/frenchtutor/contracts/categoryfaq/categories/home.json";
import lessons from "@/app/reactedge/frenchtutor/contracts/categoryfaq/categories/lessons.json";
import contact from "@/app/reactedge/frenchtutor/contracts/categoryfaq/categories/contact.json";
import culture from "@/app/reactedge/frenchtutor/contracts/categoryfaq/categories/culture.json";

// Select the entity on the server so only this page's questions reach the client.
const questions = { home, lessons, contact, culture };
export type FaqEntity = keyof typeof questions;

export default function CategoryFaq({ entityId }: { entityId: FaqEntity }) {
  return <CategoryFaqClient key={entityId} questions={questions[entityId]} />;
}
