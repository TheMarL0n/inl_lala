"use server";

import { headers } from "next/headers";
import { z } from "zod";

const contactoSchema = z.object({
  nombre: z
    .string()
    .trim()
    .min(2, "El nombre es obligatorio")
    .max(100, "Máximo 100 caracteres"),
  apellido: z
    .string()
    .trim()
    .min(2, "El apellido es obligatorio")
    .max(100, "Máximo 100 caracteres"),
  telefono: z
    .string()
    .trim()
    .min(7, "Ingresa un teléfono válido")
    .max(25, "Máximo 25 caracteres")
    .regex(/^[+\d\s()-]+$/, "Formato de teléfono no válido"),
  empresa: z
    .string()
    .trim()
    .min(2, "La institución es obligatoria")
    .max(150, "Máximo 150 caracteres"),
  mensaje: z
    .string()
    .trim()
    .min(2, "El mensaje es obligatorio")
    .max(1500, "Máximo 1500 caracteres"),
});

const ALLOWED_HOSTS = new Set([
  "institutolala.com.mx",
  "www.institutolala.com.mx",
  "localhost:3000",
  "127.0.0.1:3000",
]);

async function isAllowedOrigin() {
  const hdrs = await headers();
  const origin = hdrs.get("origin");
  const referer = hdrs.get("referer");
  const host = hdrs.get("host");

  if (host) {
    ALLOWED_HOSTS.add(host);
  }

  const candidate = origin || referer;
  if (!candidate) return true;

  try {
    const parsedUrl = new URL(candidate);
    return (
      ALLOWED_HOSTS.has(parsedUrl.host) ||
      parsedUrl.hostname.endsWith(".azurewebsites.net")
    );
  } catch {
    return false;
  }
}

const emptyErrors = {
  nombre: "",
  apellido: "",
  telefono: "",
  empresa: "",
  mensaje: "",
};

export async function sendContacto(prevState, formData) {
  if (!(await isAllowedOrigin())) {
    return {
      success: "",
      error: "Origen de solicitud no permitido.",
      timestamp: Date.now(),
      errors: emptyErrors,
    };
  }

  const rawData = {
    nombre: String(formData.get("nombre") ?? ""),
    apellido: String(formData.get("apellido") ?? ""),
    telefono: String(formData.get("telefono") ?? ""),
    empresa: String(formData.get("empresa") ?? ""),
    mensaje: String(formData.get("mensaje") ?? ""),
  };

  const parsed = contactoSchema.safeParse(rawData);

  if (!parsed.success) {
    return {
      success: "",
      error: "",
      timestamp: Date.now(),
      errors: {
        ...emptyErrors,
        ...parsed.error.flatten().fieldErrors,
      },
    };
  }

  try {
    const hdrs = await headers();
    const host = hdrs.get("host");
    const protocol = hdrs.get("x-forwarded-proto") || "https";
    const dynamicBaseUrl = host ? `${protocol}://${host}` : null;
    const baseUrl =
      dynamicBaseUrl || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

    const res = await fetch(`${baseUrl}/api/sendContacto`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(dynamicBaseUrl && { Origin: dynamicBaseUrl }),
      },
      body: JSON.stringify({
        ...parsed.data,
        tipo: "contacto",
      }),
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        success: "",
        error: "No se pudo enviar tu solicitud. Intenta de nuevo.",
        timestamp: Date.now(),
        errors: emptyErrors,
      };
    }

    return {
      success: "Mensaje enviado correctamente.",
      error: "",
      timestamp: Date.now(),
      errors: emptyErrors,
    };
  } catch {
    return {
      success: "",
      error: "Ocurrió un error de conexión al enviar.",
      timestamp: Date.now(),
      errors: emptyErrors,
    };
  }
}