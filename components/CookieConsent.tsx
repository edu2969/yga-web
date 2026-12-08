"use client";

import { useEffect, useRef, useState } from "react";

const preferenceKey = "yga-cookie-preference";

export default function CookieConsent() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const preference = localStorage.getItem(preferenceKey);
      if (preference === "accepted" || preference === "rejected") {
        setSaved(true);
        return;
      }
    } catch {
      setError("No se pudo leer tu preferencia en este navegador.");
    }
    dialogRef.current?.showModal();
  }, []);

  function choose(preference: "accepted" | "rejected") {
    try {
      localStorage.setItem(preferenceKey, preference);
      setSaved(true);
      setError("");
      dialogRef.current?.close();
    } catch {
      setError("No se pudo guardar tu preferencia. Revisa la configuración de almacenamiento de tu navegador.");
    }
  }

  return (
    <>
      {saved && (
        <button type="button" className="cookie-settings" onClick={() => dialogRef.current?.showModal()}>
          Cookies
        </button>
      )}
      <dialog ref={dialogRef} className="site-dialog cookie-dialog" aria-labelledby="cookie-title" onCancel={(event) => event.preventDefault()}>
        <h2 id="cookie-title">Preferencias de cookies</h2>
        <p>Usamos el almacenamiento local de tu navegador para recordar tu elección sobre cookies. Puedes modificarla en cualquier momento desde «Cookies».</p>
        <div className="dialog-actions">
          <button type="button" onClick={() => choose("rejected")}>Rechazar</button>
          <button type="button" className="dialog-primary" onClick={() => choose("accepted")}>Aceptar</button>
        </div>
        {error && (
          <>
            <p role="alert">{error}</p>
            <button type="button" onClick={() => { setSaved(true); dialogRef.current?.close(); }}>
              Continuar sin guardar
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
