import { z } from "zod";

const contactSchema = z.object({
  nombre: z.string().trim().min(1).max(120),
  telefono: z.string().trim().min(3).max(40),
  email: z.string().trim().email().max(254),
  texto: z.string().trim().min(1).max(5000),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Los datos enviados no son válidos." }, { status: 400 });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return Response.json({ error: "Revisa los datos del formulario." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    console.error("Falta configurar RESEND_API_KEY o RESEND_FROM_EMAIL.");
    return Response.json({ error: "El servicio de contacto no está configurado." }, { status: 503 });
  }

  const { nombre, telefono, email, texto } = result.data;
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: ["contacto@yga.cl"],
        reply_to: email,
        subject: "Nuevo contacto desde yGa",
        text: `Nombre: ${nombre}\nTeléfono: ${telefono}\nEmail: ${email}\n\nMensaje:\n${texto}`,
      }),
    });

    if (!response.ok) {
      console.error("Resend rechazó el envío:", response.status);
      return Response.json({ error: "No pudimos enviar tu mensaje. Inténtalo nuevamente." }, { status: 502 });
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("No se pudo conectar con Resend:", error);
    return Response.json({ error: "No pudimos enviar tu mensaje. Inténtalo nuevamente." }, { status: 502 });
  }
}
