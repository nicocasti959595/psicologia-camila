import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: `Cómo trata tus datos personales ${site.legalName}.`,
  robots: { index: false, follow: true },
};

export default function Privacidad() {
  return (
    <LegalLayout title="Política de privacidad" updated="Junio 2026">
      <p>
        En el sitio de {site.legalName} respetamos y cuidamos tu privacidad. Esta
        política explica qué datos recopilamos cuando nos contactás y cómo los
        utilizamos, en línea con la Ley 25.326 de Protección de los Datos
        Personales de la República Argentina.
      </p>

      <h2>Qué datos recopilamos</h2>
      <p>
        Recopilamos únicamente los datos que vos nos brindás voluntariamente al
        completar el formulario de contacto o al escribirnos por WhatsApp,
        teléfono o email: nombre, número de teléfono, motivo de consulta,
        modalidad de preferencia y el detalle que quieras compartir.
      </p>

      <h2>Datos sensibles y secreto profesional</h2>
      <p>
        Toda información relativa a tu salud o a tu motivo de consulta es
        considerada un <strong>dato sensible</strong> y recibe el máximo nivel de
        protección. Lo que compartas, tanto en el contacto inicial como durante el
        proceso terapéutico, está amparado por el <strong>secreto profesional</strong>,
        un deber ético y legal de la práctica psicológica. No se comparte con
        terceros, salvo las excepciones previstas por la ley y los códigos de ética
        (por ejemplo, situaciones de riesgo grave para tu vida o la de terceros).
      </p>

      <h2>Para qué los usamos</h2>
      <p>
        Usamos tus datos exclusivamente para responder tu consulta, coordinar y
        confirmar las sesiones y darte seguimiento. No los utilizamos con fines
        publicitarios ni los cedemos a terceros con ese propósito.
      </p>

      <h2>Con quién los compartimos</h2>
      <p>
        No vendemos ni cedemos tus datos. El formulario de contacto abre una
        conversación de WhatsApp; al enviarlo, el mensaje se transmite a través de
        WhatsApp, sujeto a sus propias políticas de privacidad.
      </p>

      <h2>Tus derechos</h2>
      <p>
        Podés solicitar el acceso, la rectificación o la eliminación de tus datos
        en cualquier momento escribiéndonos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>. La Agencia de Acceso a
        la Información Pública es el órgano de control de la Ley 25.326.
      </p>

      <h2>Contacto</h2>
      <p>
        Ante cualquier duda sobre esta política, escribinos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalLayout>
  );
}
