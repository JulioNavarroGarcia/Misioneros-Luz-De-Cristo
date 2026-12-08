const DESTINO = "misionerosluzdecristo2012@gmail.com";
const REMITENTE = "Web Misioneros Luz de Cristo <web@misionerosluzdecristo.com>";
const LIMITES = { nombre: 100, ciudad: 100, contacto: 150, participacion: 100, mensaje: 3000 };

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

const escapar = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function onRequestPost({ request, env }) {
  const origen = request.headers.get("Origin");
  if (origen && new URL(origen).hostname !== new URL(request.url).hostname) {
    return json({ ok: false, error: "Origen no permitido" }, 403);
  }

  let datos;
  try {
    datos = Object.fromEntries(await request.formData());
  } catch {
    return json({ ok: false, error: "Datos inválidos" }, 400);
  }

  if (datos.empresa) return json({ ok: true });

  const campos = {};
  for (const [clave, max] of Object.entries(LIMITES)) {
    const valor = String(datos[clave] || "").trim();
    if (!valor || valor.length > max) return json({ ok: false, error: `Revisa el campo ${clave}` }, 400);
    campos[clave] = valor;
  }

  const filas = [
    ["Nombre", campos.nombre],
    ["Ciudad", campos.ciudad],
    ["Contacto", campos.contacto],
    ["Interés", campos.participacion],
  ]
    .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#7a5a2a"><b>${k}</b></td><td>${escapar(v)}</td></tr>`)
    .join("");

  const respuesta = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: REMITENTE,
      to: [DESTINO],
      reply_to: campos.contacto.includes("@") ? campos.contacto : undefined,
      subject: `[Web] ${campos.participacion} — ${campos.nombre}`,
      html: `<table>${filas}</table><p style="white-space:pre-wrap">${escapar(campos.mensaje)}</p>`,
      text: `Nombre: ${campos.nombre}\nCiudad: ${campos.ciudad}\nContacto: ${campos.contacto}\nInterés: ${campos.participacion}\n\n${campos.mensaje}`,
    }),
  });

  if (!respuesta.ok) return json({ ok: false, error: "No se pudo enviar" }, 502);
  return json({ ok: true });
}
