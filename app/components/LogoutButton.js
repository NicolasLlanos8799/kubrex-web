import { logout } from "../actions/auth";

export default function LogoutButton() {
  return (
    <form action={logout}>
      <button type="submit" className="auth-button auth-button--ghost">Cerrar sesión</button>
    </form>
  );
}
