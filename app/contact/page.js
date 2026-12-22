import SectionTitle from "../../components/SectionTitle";
import ContactForm from "../../components/ContactForm";

export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <section className="max-w-md">
      <SectionTitle text="Contact me" />
      <ContactForm />
    </section>
  );
}
