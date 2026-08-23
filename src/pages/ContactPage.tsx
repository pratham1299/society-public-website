import { ContactForm } from '../components/ContactForm';

export function ContactPage({ content }: { content: any }) {
  return (
    <>
      <ContactForm contact={content.contact} />
    </>
  );
}
