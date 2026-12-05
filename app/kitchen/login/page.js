import LoginForm from "./LoginForm";

export const metadata = { title: "Sign in | Baseec Kitchen" };

export default function LoginPage() {
  return (
    <main className="mx-auto grid min-h-dvh w-full max-w-md content-center gap-5 px-4 py-8 sm:px-6">
      <a
        href="/"
        className="flex w-fit items-center gap-3 rounded-xl text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <span className="grid size-11 place-items-center rounded-xl bg-(--kitchen-lime)">
          <img src="/img/mark-baseec.svg" width="36" height="36" alt="" />
        </span>
        Baseec Kitchen
      </a>

      <h1 className="text-[clamp(1.625rem,5.4vw,3.5rem)] leading-none font-extrabold tracking-[0.1em] uppercase">
        Sign in
      </h1>
      <LoginForm />
    </main>
  );
}
