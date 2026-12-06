import { useEffect } from 'react';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return <ContactForm headingAs="h1" id="contact-page" />;
}
