import useSeo from "../hooks/useSeo";
import { CONTACT } from "../data/site";
import PageHeader from "../components/PageHeader";

export default function Privacy() {
  useSeo({ title: "Privacidad - MIL990", description: "Política de privacidad de MIL990.", path: "/privacy" });
  return (
    <section className="pb-20">
      <PageHeader title="Privacidad" crumbs={[{ label: "Privacidad" }]} />
      <div className="prose-mil mx-auto mt-10 max-w-3xl px-6">
        <p>En MIL990 respetamos tu privacidad. Esta página explica qué datos recibimos y cómo los usamos.</p>
        <h4>Datos que nos enviás</h4>
        <p>Cuando nos escribís desde el formulario de contacto o por WhatsApp, recibimos los datos que vos cargás: nombre, teléfono, correo electrónico y mensaje. Los usamos únicamente para responder tu consulta y coordinar una posible propuesta de trabajo.</p>
        <h4>Con quién los compartimos</h4>
        <p>No vendemos ni cedemos tus datos a terceros. El formulario abre WhatsApp, por lo que el mensaje queda sujeto también a la política de privacidad de WhatsApp.</p>
        <h4>Tus derechos</h4>
        <p>Podés pedirnos en cualquier momento acceder, corregir o eliminar tus datos escribiendo a <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
      </div>
    </section>
  );
}
