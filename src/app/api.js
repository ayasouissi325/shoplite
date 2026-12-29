export const API = import.meta.env.VITE_API_URL || "http://localhost:3001";

export async function requete(chemin, options = {}) {
  let res;
  try {
    res = await fetch(API + chemin, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new Error(
      "Impossible de joindre le serveur API (http://localhost:3001). Vérifiez que json-server est lancé avec npm run api."
    );
  }

  if (!res.ok) {
    throw new Error(`Erreur serveur (${res.status})`);
  }

  const donnees = res.status === 204 ? null : await res.json();
  const totalHeader = res.headers.get("X-Total-Count");
  const total = totalHeader !== null ? Number(totalHeader) : Array.isArray(donnees) ? donnees.length : 0;

  return { donnees, total };
}
