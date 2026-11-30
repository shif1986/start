/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_CONTACT_ENDPOINT?: string;
  readonly VITE_SUPABASE_URL?: string;
  readonly VITE_SUPABASE_ANON_KEY?: string;
  readonly VITE_DATA_SOURCE?: "static" | "supabase";
  readonly VITE_REPORT_ENDPOINT?: string;
  readonly VITE_PUBLIC_SITE_URL?: string;
  readonly VITE_LAYOUT_PROFILE?: "local" | "compact-wide";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

declare module "*.geojson" {
  const value: any;
  export default value;
}
