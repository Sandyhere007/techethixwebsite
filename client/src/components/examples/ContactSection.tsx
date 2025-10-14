import ContactSection from '../ContactSection';

export default function ContactSectionExample() {
  return <ContactSection onSubmit={(data) => console.log('Contact form submitted:', data)} />;
}
