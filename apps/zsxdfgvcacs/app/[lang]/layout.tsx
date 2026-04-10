
import "./styles.css";
import { RootLayoutProps } from "@akanjs/client";
import { System } from "@akanjs/ui";
import { env } from "@zsxdfgvcacs/env/env.client";
import { fetch } from "@zsxdfgvcacs/client";


export const metadata = { title: "zsxdfgvcacs" };

export default function Layout({ children, params }: RootLayoutProps) {
  return (
    <System.Provider
      of={Layout}
      appName="zsxdfgvcacs"
      params={params}
      head={<link rel="icon" href="/favicon.ico" />}
      // className="bg-base-100"
      env={env}
    >
      {children}
    </System.Provider>
  );
}
  