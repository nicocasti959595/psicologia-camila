import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Términos y condiciones",
  description: `Términos y condiciones de uso del sitio de ${site.legalName}.`,
  robots: { index: false, follow: true },
};

export default function Terminos() {
  return (
    <LegalLayout title="Términos y condiciones" updated="Junio 2026">
      <p>
        Al utilizar este sitio web y/o coordinar una consulta con {site.legalName},
        aceptás los siguientes términos y condiciones.
      </p>

      <h2>Servicios</h2>
      <p>
        {site.legalName} ofrece atención psicológica —terapia individual, de
        pareja y acompañamiento a adolescentes— de forma presencial en{" "}
        {site.region} y online por videollamada. La atención psicológica no
        constituye un servicio de urgencias ni de emergencias médicas.
      </p>

      <h2>Primera consulta, honorarios y reintegros</h2>
      <p>
        La primera consulta de orientación es sin cargo y sirve para conocernos y
        evaluar cómo seguir. Las sesiones posteriores son de carácter particular;
        el valor se informa al coordinar. Se entrega factura para que puedas
        gestionar el reintegro con tu obra social o prepaga, según las condiciones
        y topes de tu cobertura. Te pedimos avisar con anticipación ante cualquier
        cancelación o reprogramación.
      </p>

      <h2>Confidencialidad</h2>
      <p>
        Todo lo trabajado en las sesiones está protegido por el secreto
        profesional, con las únicas excepciones que establecen la ley y los
        códigos de ética de la práctica psicológica. Podés consultar más detalles
        en nuestra{" "}
        <a href="/privacidad">política de privacidad</a>.
      </p>

      <h2>Alcance y responsabilidad</h2>
      <p>
        La información de este sitio es de carácter general y orientativo y no
        reemplaza una consulta profesional. Este es un{" "}
        <strong>sitio de demostración</strong>: el nombre, la matrícula, los datos
        de contacto y los testimonios son ilustrativos y no corresponden a un
        profesional real ni a una práctica habilitada. Si estás atravesando una
        crisis o una emergencia, comunicate con el <strong>911</strong> o con la
        línea de salud mental <strong>0800-345-1435 (SAME Salud Mental)</strong>.
      </p>

      <h2>Contacto</h2>
      <p>
        Por consultas sobre estos términos, escribinos a{" "}
        <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </LegalLayout>
  );
}
