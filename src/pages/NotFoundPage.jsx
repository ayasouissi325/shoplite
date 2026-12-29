import { Link } from "react-router-dom";
import { Button, EmptyState } from "../components/ui";
import { useDocumentTitle } from "../utils/useDocumentTitle";

export default function NotFoundPage() {
  useDocumentTitle("Page introuvable");
  return (
    <EmptyState
      icon="404"
      titre="Page introuvable"
      message="L'adresse demandée n'existe pas ou a été déplacée."
      action={
        <Link to="/">
          <Button>Retour à l’accueil</Button>
        </Link>
      }
    />
  );
}
