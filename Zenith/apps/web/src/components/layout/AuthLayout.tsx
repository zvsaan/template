import React from "react";

import { AppLogo } from "../ui/AppLogo";
import { LoginForm } from "../auth/LoginForm";
import { APP_CONFIG } from "@/lib/app-config";

/** Halaman login: form di kiri, panel brand bergradien di kanan (desktop). */
export const AuthLayout: React.FC = () => {
  return (
    <div className="h-dvh w-full overflow-hidden bg-white font-sans dark:bg-[#060b14]">
      <main className="mx-auto grid h-full w-full max-w-[1320px] items-center px-5 py-6 sm:px-8 lg:grid-cols-[480px_520px] lg:justify-center lg:gap-20 lg:px-10 xl:gap-28">
        <div className="auth-form-scroll flex min-h-0 max-h-[min(760px,calc(100dvh-48px))] flex-col overflow-y-auto px-0 py-4 sm:px-6 lg:px-8">
          <div className="my-auto w-full max-w-lg self-center">
            <div className="mb-6 flex justify-center">
              <AppLogo size="md" iconOnly showTagline={false} />
            </div>
            <LoginForm />
          </div>
        </div>

        <div className="hidden lg:flex lg:items-center lg:justify-center">
          <div className="relative h-[min(620px,calc(100dvh-72px))] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0a2540] via-[#13308a] to-indigo-700 shadow-[0_22px_55px_-34px_rgba(8,47,73,0.55)]">
            <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-500/30 blur-3xl" />
            <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full bg-indigo-400/25 blur-3xl" />
            <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:22px_22px]" />

            <div className="relative flex h-full flex-col justify-between p-8 text-white">
              <AppLogo size="sm" textColor="text-white" showTagline={false} />

              <div className="space-y-3">
                {APP_CONFIG.authFeatures.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-3 backdrop-blur-sm">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/15">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-sm font-bold">{title}</span>
                      <span className="block text-xs text-white/70">{desc}</span>
                    </span>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-white/25 bg-white/10 p-6 backdrop-blur-md">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-100/90">{APP_CONFIG.tagline}</p>
                <h2 className="mt-2 max-w-md text-2xl font-extrabold leading-tight tracking-tight">{APP_CONFIG.authDescription}</h2>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
