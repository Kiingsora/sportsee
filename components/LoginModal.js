import Link from "next/link";
import styles from "./LoginModal.module.css";

export default function LoginModal() {
  return (
    <form className={styles.form} method="post" aria-label="Connexion à SportSee">
      <h1>Transformez<br />vos stats en résultats</h1>
      <h2>Se connecter</h2>

      <label>
        Nom d’utilisateur
        <input type="text" name="username" autoComplete="username" required />
      </label>

      <label>
        Mot de passe
        <input type="password" name="password" autoComplete="current-password" required />
      </label>

      <div className={styles.preview}>
        <Link className="primaryButton" href="/dashboard">Se connecter</Link>
        <p>Aperçu de Sophie sans identifiants</p>
      </div>
      <details>
        <summary>Mot de passe oublié ?</summary>
        <p>Consultez les identifiants des comptes de test dans la section « Available Users » du fichier README de P6JS.</p>
      </details>
    </form>
  );
}
