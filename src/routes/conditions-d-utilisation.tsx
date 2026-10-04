import { createFileRoute, redirect } from "@tanstack/react-router";

// Ancienne adresse : redirection permanente vers /conditions-dutilisation
export const Route = createFileRoute("/conditions-d-utilisation")({
  beforeLoad: () => { throw redirect({ to: "/conditions-dutilisation", statusCode: 301 }); },
});
