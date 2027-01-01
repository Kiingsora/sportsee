export default function LoginModal() {
  return (
    <form method="post" aria-label="Connexion à SportSee">
      <h1>Connexion à SportSee</h1>

      <div>
        <label>
          Nom d’utilisateur<br />
          <input type="text" name="username" autoComplete="username" required />
        </label>
      </div>

      <div>
        <label>
          Mot de passe<br />
          <input type="password" name="password" autoComplete="current-password" required />
        </label>
      </div>

      <button type="submit" disabled>Se connecter</button>
    </form>
  );
}
