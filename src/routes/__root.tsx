import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { EcoProvider } from "../lib/eco-store";
import { LanguageProvider, useI18n } from "../lib/i18n";
import { SiteNav } from "../components/site-nav";
import { SiteFooter } from "../components/site-footer";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  const { tx } = useI18n();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold">404</h1>
        <h2 className="mt-4 text-xl font-semibold">{tx("Page not found", "الصفحة غير موجودة")}</h2>
        <p className="mt-2 text-sm text-muted-foreground">{tx("The page you're looking for doesn't exist or has been moved.", "الصفحة التي تبحث عنها غير موجودة أو تم نقلها.")}</p>
        <Link to="/" className="mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">{tx("Go home", "العودة للرئيسية")}</Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  const { tx } = useI18n();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold">{tx("This page didn't load", "تعذر تحميل هذه الصفحة")}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{tx("Something went wrong. You can try refreshing or head back home.", "حدث خطأ ما. يمكنك المحاولة مجدداً أو العودة للرئيسية.")}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">{tx("Try again", "حاول مجدداً")}</button>
          <a href="/" className="rounded-md border border-input bg-background px-4 py-2 text-sm font-medium">{tx("Go home", "العودة للرئيسية")}</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "GaiaGro — eco travel companion for Dubai" },
      { name: "description", content: "Discover eco places, earn EcoCoins through verified missions, and report city issues in Dubai." },
      { name: "author", content: "GaiaGro" },
      { property: "og:title", content: "GaiaGro — eco travel companion for Dubai" },
      { property: "og:description", content: "Discover eco places, earn EcoCoins, and report city issues in Dubai." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600&family=Noto+Kufi+Arabic:wght@400;500;600;700&family=Unbounded:wght@500;700;800&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <head><HeadContent /></head>
      <body className="font-sans antialiased">
        <LanguageProvider>{children}</LanguageProvider>
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <EcoProvider>
        <SiteNav />
        <Outlet />
        <SiteFooter />
        <Toaster />
      </EcoProvider>
    </QueryClientProvider>
  );
}
