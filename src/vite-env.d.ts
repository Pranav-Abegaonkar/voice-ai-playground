/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_VIDEOSDK_TOKEN:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJhcGlrZXkiOiI1NjFiNjlkYS0yYTJhLTQ1NDctODNhMi0xMDEwYTk2Y2U1YzciLCJwZXJtaXNzaW9ucyI6WyJhbGxvd19qb2luIl0sImlhdCI6MTc1ODEwNzM0MywiZXhwIjoxNzU4NzEyMTQzfQ.PQRuIsc0HG-Ap6j7hpomgmXuIZJTUIUGsUicqYZPwoY";
  readonly VITE_API_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
