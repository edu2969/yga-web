"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiCheckCircle, FiMail } from "react-icons/fi";

export default function ContactDialog({ onClose }: { onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  useEffect(() => {
    if (!sent) return;
    const timeout = setTimeout(() => dialogRef.current?.close(), 3000);
    return () => clearTimeout(timeout);
  }, [sent]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending || sent) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setSent(false);
    setMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!response.ok) {
        setMessage("No pudimos enviar tu mensaje. Inténtalo nuevamente o contáctanos directamente.");
        return;
      }
      setSent(true);
    } catch {
      setMessage("No pudimos conectar con el servicio. Inténtalo nuevamente.");
    } finally {
      setSending(false);
    }
  }

  return (
    <dialog ref={dialogRef} className="site-dialog" aria-labelledby="contact-title" onClose={onClose}>
      {sent ? (
        <div className="contact-success" role="status">
          <FiCheckCircle className="contact-check" aria-hidden="true" />
          <h2 id="contact-title">¡Mensaje enviado!</h2>
          <p>Gracias por contactarnos.</p>
        </div>
      ) : (
        <>
          <div className="site-dialog-header">
            <h2 id="contact-title">Contacto</h2>
            <button type="button" onClick={() => dialogRef.current?.close()} aria-label="Cerrar contacto">×</button>
          </div>
          <p>Cuéntanos en qué podemos ayudarte.</p>
          <div className="contact-links">
            <a href="https://wa.me/56994974378" target="_blank" rel="noopener noreferrer"><FaWhatsapp aria-hidden="true" /> WhatsApp: +56 9 9497 4378</a>
            <a href="mailto:contacto@yga.cl"><FiMail aria-hidden="true" /> contacto@yga.cl</a>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label>Nombres<input name="nombre" autoComplete="name" required maxLength={120} disabled={sending} /></label>
            <label>Teléfono<input name="telefono" type="tel" autoComplete="tel" required minLength={3} maxLength={40} disabled={sending} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} disabled={sending} /></label>
            <label>Mensaje<textarea name="texto" required maxLength={5000} rows={4} disabled={sending} /></label>
            <button type="submit" className="dialog-primary contact-submit" disabled={sending}>
              <span aria-live="polite" className="contact-submit-status">
                {sending && <span className="contact-spinner" aria-hidden="true" />}
                {sending ? "Enviando..." : "Enviar mensaje"}
              </span>
            </button>
            {message && <p role="alert">{message}</p>}
          </form>
        </>
      )}
    </dialog>
  );
}
