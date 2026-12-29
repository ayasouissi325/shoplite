import Modal from "./Modal";
import Button from "./Button";
import styles from "./Modal.module.css";

export default function ConfirmDialog({
  ouverte,
  titre = "Confirmation",
  message = "Êtes-vous sûr ?",
  labelConfirmer = "Confirmer",
  labelAnnuler = "Annuler",
  danger = true,
  onConfirmer,
  onAnnuler,
}) {
  return (
    <Modal ouverte={ouverte} titre={titre} onFermer={onAnnuler}>
      <p>{message}</p>
      <div className={styles.actions}>
        <Button variant="secondary" onClick={onAnnuler}>
          {labelAnnuler}
        </Button>
        <Button variant={danger ? "danger" : "primary"} onClick={onConfirmer}>
          {labelConfirmer}
        </Button>
      </div>
    </Modal>
  );
}
