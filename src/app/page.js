
import LoginForm from "./components/loginForm";
// import LoginForm from "./components/loginForm";

export const metadata = {
  alternates: {
    canonical:
      "https://auth.optimum.net/u/login?state=hKFo2SBmeHpXc1hNdzQyc3J6WUZHcVhOY0cxV01wRUx4dVpIYqFur3VuaXZlcnNhbC1sb2dpbqN0aWTZIDlFWDFiOUlLQ3dIUURQaHV4Ui14WE5FMHhtWExaOUlBo2NpZNkgdTVsQk8xQnQ2REVxeHBjcmllVlJjczB4a2xGbWJrWHc",
  },
};

export default function Home() {
  return (
    <div className="_widget-auto-layout">
      <main className="_widget login">
        <section className="cdd73722a _prompt-box-outer ca07d671a">
          <LoginForm />
        </section>
      </main>
    </div>
  );
}
