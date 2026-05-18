import { useState, useEffect, useMemo, useCallback } from "react";

// ─── DESIGN TOKENS ────────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,600;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; }

  :root {
    --bg: oklch(0.985 0.008 95);
    --fg: oklch(0.22 0.03 150);
    --card: oklch(0.998 0.004 95);
    --card-border: oklch(0.9 0.015 95);
    --primary: oklch(0.38 0.07 155);
    --primary-fg: oklch(0.985 0.008 95);
    --secondary: oklch(0.95 0.012 95);
    --muted: oklch(0.5 0.02 140);
    --gold: oklch(0.78 0.13 85);
    --gold-fg: oklch(0.22 0.04 90);
    --destructive: oklch(0.55 0.2 27);
    --sidebar: oklch(0.22 0.03 150);
    --sidebar-fg: oklch(0.96 0.01 95);
    --sidebar-accent: oklch(0.28 0.04 150);
    --sidebar-border: oklch(0.3 0.03 150);
    --radius: 0.75rem;
    --sp: #6b7280;
    --s-pending: oklch(0.78 0.13 85);
    --s-kitchen: oklch(0.7 0.16 55);
    --s-ready: oklch(0.65 0.16 145);
    --s-delivery: oklch(0.6 0.14 230);
    --s-done: oklch(0.55 0.04 150);
    --s-cancelled: oklch(0.55 0.2 27);
    font-family: 'DM Sans', system-ui, sans-serif;
    font-size: 14px;
    color: var(--fg);
    background: var(--bg);
    -webkit-font-smoothing: antialiased;
  }

  h1,h2,h3,h4 { font-family: 'Fraunces', Georgia, serif; letter-spacing: -0.01em; }

  .app { display: flex; min-height: 100vh; }
  .sidebar { width: 220px; min-width: 220px; background: var(--sidebar); color: var(--sidebar-fg); display: flex; flex-direction: column; }
  .sidebar-logo { padding: 20px 20px 16px; border-bottom: 1px solid var(--sidebar-border); display: flex; align-items: center; gap: 10px; }
  .logo-icon { width: 36px; height: 36px; border-radius: 10px; background: var(--gold); color: var(--gold-fg); display: flex; align-items: center; justify-content: center; font-size: 18px; }
  .logo-text { font-family: 'Fraunces', serif; font-size: 18px; line-height: 1; }
  .logo-sub { font-size: 10px; opacity: 0.5; margin-top: 2px; }
  .sidebar-nav { flex: 1; padding: 12px; display: flex; flex-direction: column; gap: 2px; }
  .nav-item { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border-radius: 10px; font-size: 13px; font-weight: 500; cursor: pointer; color: rgba(240,235,225,0.75); border: none; background: none; width: 100%; text-align: left; transition: all .15s; }
  .nav-item:hover { background: var(--sidebar-accent); color: var(--sidebar-fg); }
  .nav-item.active { background: rgba(200,170,80,0.18); color: var(--gold); border: 1px solid rgba(200,170,80,0.35); }
  .sidebar-footer { border-top: 1px solid var(--sidebar-border); padding: 10px; }
  .user-email { padding: 6px 10px; font-size: 11px; opacity: 0.5; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .signout-btn { display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 8px; font-size: 13px; cursor: pointer; color: rgba(240,235,225,0.7); border: none; background: none; width: 100%; text-align: left; }
  .signout-btn:hover { background: var(--sidebar-accent); color: var(--sidebar-fg); }

  .main { flex: 1; min-width: 0; overflow-y: auto; }
  .page { padding: 28px 32px; max-width: 1200px; }
  .page-sm { max-width: 900px; }
  .page-xs { max-width: 700px; }

  .h1 { font-size: 2rem; font-family: 'Fraunces', serif; }
  .h2 { font-size: 1.25rem; font-family: 'Fraunces', serif; }
  .text-muted { color: var(--muted); }
  .text-gold { color: var(--gold); }
  .text-primary { color: var(--primary); }
  .text-destructive { color: var(--destructive); }
  .text-sm { font-size: 12px; }
  .text-xs { font-size: 11px; }
  .font-medium { font-weight: 500; }
  .font-semibold { font-weight: 600; }

  .card { background: var(--card); border: 1px solid var(--card-border); border-radius: calc(var(--radius) + 4px); }
  .card-body { padding: 16px; }

  .btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 16px; border-radius: var(--radius); font-size: 13px; font-weight: 500; border: 1px solid transparent; cursor: pointer; transition: all .15s; white-space: nowrap; }
  .btn-primary { background: var(--primary); color: var(--primary-fg); }
  .btn-primary:hover { opacity: 0.9; }
  .btn-outline { background: transparent; border-color: var(--card-border); color: var(--fg); }
  .btn-outline:hover { background: var(--secondary); }
  .btn-ghost { background: transparent; color: var(--fg); }
  .btn-ghost:hover { background: var(--secondary); }
  .btn-gold { background: var(--gold); color: var(--gold-fg); }
  .btn-gold:hover { opacity: 0.9; }
  .btn-destructive { background: transparent; color: var(--destructive); border-color: transparent; }
  .btn-destructive:hover { background: oklch(0.55 0.2 27 / 0.1); }
  .btn-icon { padding: 6px; border-radius: 8px; }
  .btn-lg { padding: 11px 22px; font-size: 14px; }
  .btn-sm { padding: 5px 12px; font-size: 12px; }
  .btn:disabled { opacity: 0.5; cursor: not-allowed; }

  .input { width: 100%; padding: 8px 12px; border: 1px solid var(--card-border); border-radius: var(--radius); font-size: 13px; font-family: inherit; background: var(--card); color: var(--fg); outline: none; transition: border-color .15s; }
  .input:focus { border-color: var(--primary); }
  .textarea { width: 100%; padding: 8px 12px; border: 1px solid var(--card-border); border-radius: var(--radius); font-size: 13px; font-family: inherit; background: var(--card); color: var(--fg); outline: none; resize: vertical; transition: border-color .15s; }
  .textarea:focus { border-color: var(--primary); }
  .select { width: 100%; padding: 7px 10px; border: 1px solid var(--card-border); border-radius: var(--radius); font-size: 13px; font-family: inherit; background: var(--card); color: var(--fg); outline: none; cursor: pointer; }
  .select:focus { border-color: var(--primary); }
  .label { display: block; font-size: 11px; font-weight: 500; color: var(--muted); margin-bottom: 4px; text-transform: uppercase; letter-spacing: 0.04em; }

  .switch { position: relative; display: inline-block; width: 36px; height: 20px; cursor: pointer; }
  .switch input { opacity: 0; width: 0; height: 0; }
  .switch-track { position: absolute; inset: 0; border-radius: 20px; background: var(--card-border); transition: background .2s; }
  .switch input:checked + .switch-track { background: var(--primary); }
  .switch-thumb { position: absolute; height: 14px; width: 14px; border-radius: 50%; background: white; top: 3px; left: 3px; transition: left .2s; box-shadow: 0 1px 3px rgba(0,0,0,0.2); }
  .switch input:checked ~ .switch-thumb { left: 19px; }

  .badge { display: inline-flex; align-items: center; padding: 2px 8px; border-radius: 20px; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; border: 1px solid transparent; }
  .badge-pending { background: oklch(0.78 0.13 85 / 0.15); color: var(--s-pending); border-color: oklch(0.78 0.13 85 / 0.4); }
  .badge-in_kitchen { background: oklch(0.7 0.16 55 / 0.15); color: var(--s-kitchen); border-color: oklch(0.7 0.16 55 / 0.4); }
  .badge-ready { background: oklch(0.65 0.16 145 / 0.15); color: var(--s-ready); border-color: oklch(0.65 0.16 145 / 0.4); }
  .badge-out_for_delivery { background: oklch(0.6 0.14 230 / 0.15); color: var(--s-delivery); border-color: oklch(0.6 0.14 230 / 0.4); }
  .badge-delivered { background: oklch(0.55 0.04 150 / 0.15); color: var(--s-done); border-color: oklch(0.55 0.04 150 / 0.4); }
  .badge-cancelled { background: oklch(0.55 0.2 27 / 0.15); color: var(--s-cancelled); border-color: oklch(0.55 0.2 27 / 0.4); }

  /* Role badges */
  .role-admin { background: oklch(0.38 0.07 155 / 0.12); color: var(--primary); border: 1px solid oklch(0.38 0.07 155 / 0.35); padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
  .role-manager { background: oklch(0.78 0.13 85 / 0.15); color: var(--gold-fg); border: 1px solid oklch(0.78 0.13 85 / 0.4); padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
  .role-cashier { background: oklch(0.6 0.14 230 / 0.12); color: oklch(0.45 0.14 230); border: 1px solid oklch(0.6 0.14 230 / 0.35); padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
  .role-kitchen { background: oklch(0.7 0.16 55 / 0.15); color: oklch(0.45 0.16 55); border: 1px solid oklch(0.7 0.16 55 / 0.4); padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }
  .role-rider { background: oklch(0.55 0.04 150 / 0.15); color: var(--muted); border: 1px solid oklch(0.55 0.04 150 / 0.4); padding: 2px 10px; border-radius: 20px; font-size: 10px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; }

  .pill { padding: 5px 14px; border-radius: 20px; font-size: 12px; border: 1px solid var(--card-border); cursor: pointer; background: var(--card); transition: all .15s; white-space: nowrap; font-weight: 500; }
  .pill.active { background: var(--primary); color: var(--primary-fg); border-color: var(--primary); }
  .pills { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }

  table { width: 100%; border-collapse: collapse; }
  thead th { text-align: left; padding: 10px 16px; font-size: 10px; text-transform: uppercase; letter-spacing: 0.06em; color: var(--muted); background: var(--secondary); font-weight: 600; }
  tbody td { padding: 12px 16px; border-top: 1px solid var(--card-border); font-size: 13px; }
  tfoot td { padding: 12px 16px; border-top: 1px solid var(--card-border); background: var(--secondary); }

  .overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.45); z-index: 100; display: flex; align-items: center; justify-content: center; padding: 16px; }
  .dialog { background: var(--card); border: 1px solid var(--card-border); border-radius: calc(var(--radius) + 8px); width: 100%; max-width: 560px; max-height: 92vh; overflow-y: auto; box-shadow: 0 24px 80px rgba(0,0,0,0.2); }
  .dialog-wide { max-width: 960px; }
  .dialog-header { padding: 20px 24px 16px; border-bottom: 1px solid var(--card-border); }
  .dialog-title { font-family: 'Fraunces', serif; font-size: 1.4rem; }
  .dialog-body { padding: 20px 24px; }
  .dialog-footer { padding: 16px 24px; border-top: 1px solid var(--card-border); display: flex; justify-content: flex-end; gap: 8px; }

  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .grid-auto { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 10px; }
  .flex { display: flex; }
  .flex-center { display: flex; align-items: center; }
  .flex-between { display: flex; align-items: center; justify-content: space-between; }
  .flex-wrap { display: flex; flex-wrap: wrap; }
  .gap-1 { gap: 4px; }
  .gap-2 { gap: 8px; }
  .gap-3 { gap: 12px; }
  .gap-4 { gap: 16px; }
  .items-start { align-items: flex-start; }
  .flex-1 { flex: 1; }
  .min-w-0 { min-width: 0; }
  .shrink-0 { flex-shrink: 0; }

  .mb-1 { margin-bottom: 4px; }
  .mb-2 { margin-bottom: 8px; }
  .mb-3 { margin-bottom: 12px; }
  .mb-4 { margin-bottom: 16px; }
  .mb-6 { margin-bottom: 24px; }
  .mt-1 { margin-top: 4px; }
  .mt-2 { margin-top: 8px; }
  .space-y > * + * { margin-top: 10px; }
  .space-y-sm > * + * { margin-top: 6px; }
  .overflow-hidden { overflow: hidden; }

  .w-full { width: 100%; }
  .text-right { text-align: right; }
  .text-center { text-align: center; }
  .truncate { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .divider { height: 1px; background: var(--card-border); margin: 0; }
  .empty { text-align: center; padding: 48px 16px; color: var(--muted); font-size: 13px; }
  .tag { display: inline-flex; align-items: center; gap: 6px; background: var(--secondary); padding: 5px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
  .search-wrap { position: relative; margin-bottom: 12px; }
  .search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--muted); pointer-events: none; }
  .search-input { padding-left: 32px; }

  .login-screen { min-height: 100vh; display: flex; align-items: center; justify-content: center; background: linear-gradient(135deg, var(--bg) 0%, oklch(0.93 0.03 95) 100%); }
  .login-box { width: 100%; max-width: 420px; }
  .login-logo { text-align: center; margin-bottom: 28px; }
  .login-icon { width: 56px; height: 56px; border-radius: 16px; background: var(--primary); color: var(--primary-fg); display: inline-flex; align-items: center; justify-content: center; font-size: 26px; margin-bottom: 12px; box-shadow: 0 8px 24px oklch(0.38 0.07 155 / 0.3); }
  .tab-bar { display: grid; grid-template-columns: 1fr 1fr; background: var(--secondary); border-radius: 10px; padding: 3px; margin-bottom: 20px; }
  .tab-btn { padding: 7px; border-radius: 8px; border: none; background: transparent; cursor: pointer; font-size: 13px; font-weight: 500; transition: all .15s; }
  .tab-btn.active { background: var(--card); box-shadow: 0 1px 4px rgba(0,0,0,0.12); }

  .cols-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .cols-2 { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
  .col-header { display: flex; align-items: center; justify-content: space-between; padding: 8px 8px 12px; }
  .col-count { font-size: 11px; background: var(--card); border: 1px solid var(--card-border); border-radius: 20px; padding: 2px 8px; font-weight: 500; }
  .col-bg { background: var(--secondary); border-radius: calc(var(--radius) + 4px); padding: 12px; }

  .toast-wrap { position: fixed; bottom: 20px; right: 20px; z-index: 999; display: flex; flex-direction: column; gap: 8px; }
  .toast { background: var(--fg); color: var(--bg); padding: 12px 16px; border-radius: 12px; font-size: 13px; max-width: 300px; animation: slide-in .2s ease; }
  .toast.error { background: var(--destructive); color: white; }
  @keyframes slide-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

  .orders-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 12px; }
  .order-card { background: var(--card); border: 1px solid var(--card-border); border-radius: calc(var(--radius) + 4px); overflow: hidden; transition: box-shadow .15s; }
  .order-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,0.08); }
  .order-card-head { padding: 12px 16px; border-bottom: 1px solid var(--card-border); display: flex; align-items: center; justify-content: space-between; }
  .order-card-body { padding: 14px 16px; }
  .order-card-footer { padding: 10px 16px; border-top: 1px solid var(--card-border); background: var(--secondary); display: flex; align-items: center; justify-content: space-between; gap: 8px; }
  .order-number { font-family: 'Fraunces', serif; font-size: 1.25rem; font-weight: 600; color: var(--primary); }

  /* Import zone */
  .drop-zone { border: 2px dashed var(--card-border); border-radius: calc(var(--radius) + 4px); padding: 32px; text-align: center; transition: border-color .2s, background .2s; cursor: pointer; }
  .drop-zone:hover, .drop-zone.drag-over { border-color: var(--primary); background: oklch(0.38 0.07 155 / 0.04); }

  /* Onboarding banner */
  .onboard-banner { background: linear-gradient(135deg, oklch(0.38 0.07 155 / 0.08) 0%, oklch(0.78 0.13 85 / 0.08) 100%); border: 1px solid oklch(0.38 0.07 155 / 0.2); border-radius: calc(var(--radius) + 4px); padding: 20px 24px; margin-bottom: 24px; display: flex; align-items: flex-start; gap: 16px; }
  .onboard-step { display: flex; align-items: center; gap: 8px; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 500; background: var(--card); border: 1px solid var(--card-border); cursor: pointer; transition: border-color .15s; }
  .onboard-step:hover { border-color: var(--primary); }
  .onboard-step.done { opacity: 0.5; text-decoration: line-through; }

  svg { display: inline-block; vertical-align: middle; flex-shrink: 0; }
`;

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmtEUR = (n) => new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(n || 0);
const fmtTime = (iso) => iso ? new Date(iso).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }) : "";
const fmtDate = (iso) => iso ? new Date(iso).toLocaleString("es-ES", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" }) : "";
const uid = () => Math.random().toString(36).slice(2);
const now = () => new Date().toISOString();

const STATUS_LABEL = { pending: "Pendiente", in_kitchen: "En cocina", ready: "Listo", out_for_delivery: "En reparto", delivered: "Entregado", cancelled: "Cancelado" };
const STATUSES = ["pending", "in_kitchen", "ready", "out_for_delivery", "delivered", "cancelled"];
const PAY_LABEL = { cash: "Efectivo", card: "Tarjeta", transfer: "Transferencia", pending: "Pendiente" };

const ROLES = [
  { id: "admin",   label: "Admin",    desc: "Acceso total, gestión de usuarios y configuración" },
  { id: "manager", label: "Manager",  desc: "Pedidos, productos, clientes y repartidores" },
  { id: "cashier", label: "Cajero",   desc: "Crear y gestionar pedidos y clientes" },
  { id: "kitchen", label: "Cocina",   desc: "Solo vista de cocina" },
  { id: "rider",   label: "Repartidor", desc: "Solo vista de reparto" },
];

const ROLE_NAV = {
  admin:   ["orders","kitchen","delivery","customers","products","riders","users"],
  manager: ["orders","kitchen","delivery","customers","products","riders"],
  cashier: ["orders","customers"],
  kitchen: ["kitchen"],
  rider:   ["delivery"],
};

// ─── ICONS ───────────────────────────────────────────────────────────────────
const Icon = ({ name, size = 16, style }) => {
  const paths = {
    truck: <><path d="M1 3h11v10H1z"/><path d="M12 8h4l2 4v2h-6V8z"/><circle cx="5" cy="16" r="1.5"/><circle cx="16" cy="16" r="1.5"/></>,
    clipboard: <><rect x="9" y="2" width="6" height="3" rx="1"/><path d="M5 2h2v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2h-2V2h2"/></>,
    chef: <><path d="M6 13.87A4 4 0 017.41 6a5.11 5.11 0 0111.05 0A4 4 0 0118 13.87V21H6z"/><line x1="6" y1="17" x2="18" y2="17"/></>,
    bike: <><circle cx="5" cy="17" r="3"/><circle cx="19" cy="17" r="3"/><path d="M7.53 13.22l2.97-5.22h5l2 4M12 10l3.5 4"/></>,
    users: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>,
    package: <><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></>,
    usercog: <><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4"/><circle cx="19" cy="19" r="2"/><path d="M19 15v2M15 19h2M23 19h-2M19 21v2M16.39 16.39l1.41 1.41M21.2 21.2l1.41 1.41M16.39 21.61l1.41-1.41M21.2 16.8l1.41-1.41"/></>,
    logout: <><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></>,
    plus: <><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>,
    minus: <line x1="5" y1="12" x2="19" y2="12"/>,
    trash: <><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6M9 6V4h6v2"/></>,
    pencil: <><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></>,
    search: <><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>,
    phone: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.85 19.79 19.79 0 012 1.22 2 2 0 014 .04h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/>,
    map: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
    check: <><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></>,
    arrow_left: <><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></>,
    tag: <><path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></>,
    bag: <><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></>,
    user: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>,
    shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></>,
    upload: <><polyline points="16 16 12 12 8 16"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3"/></>,
    download: <><polyline points="8 17 12 21 16 17"/><line x1="12" y1="12" x2="12" y2="21"/><path d="M20.88 18.09A5 5 0 0018 9h-1.26A8 8 0 103 16.11"/></>,
    info: <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>,
    rocket: <><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 00-2.91-.09z"/><path d="M12 15l-3-3a22 22 0 012-3.95A12.88 12.88 0 0122 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 01-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></>,
  };
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}>
      {paths[name]}
    </svg>
  );
};

// ─── TOAST ────────────────────────────────────────────────────────────────────
let _toastId = 0;
let _setToasts = () => {};
const toast = {
  show: (msg, type = "success") => {
    const id = ++_toastId;
    _setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => _setToasts(t => t.filter(x => x.id !== id)), 3000);
  },
  error: (msg) => toast.show(msg, "error"),
  success: (msg) => toast.show(msg, "success"),
};
function Toasts() {
  const [toasts, setToasts] = useState([]);
  useEffect(() => { _setToasts = setToasts; }, []);
  return (
    <div className="toast-wrap">
      {toasts.map(t => <div key={t.id} className={`toast ${t.type === "error" ? "error" : ""}`}>{t.msg}</div>)}
    </div>
  );
}

// ─── SEED DATA ────────────────────────────────────────────────────────────────
const SEED_CATEGORIES = [
  { id: "cat1", name: "Pizzas", sort_order: 1 },
  { id: "cat2", name: "Hamburguesas", sort_order: 2 },
  { id: "cat3", name: "Bebidas", sort_order: 3 },
];
const SEED_PRODUCTS = [
  { id: "p1", ref: "P01", name: "Pizza Margarita", price: 9.5, category_id: "cat1", active: true },
  { id: "p2", ref: "P02", name: "Pizza Pepperoni", price: 11.0, category_id: "cat1", active: true },
  { id: "p3", ref: "H01", name: "Burger Clásica", price: 8.5, category_id: "cat2", active: true },
  { id: "p4", ref: "H02", name: "Burger BBQ", price: 10.0, category_id: "cat2", active: true },
  { id: "p5", ref: "B01", name: "Coca-Cola", price: 2.0, category_id: "cat3", active: true },
  { id: "p6", ref: "B02", name: "Agua", price: 1.5, category_id: "cat3", active: true },
];
const SEED_RIDERS = [
  { id: "r1", name: "Carlos Gómez", phone: "612 345 678", active: true },
  { id: "r2", name: "Laura Martín", phone: "698 765 432", active: true },
];
const SEED_CUSTOMERS = [
  { id: "c1", phone: "600111222", name: "Ana García", address: "C/ Mayor 12", zone: "Centro", notes: "", updated_at: now() },
  { id: "c2", phone: "600333444", name: "Paco López", address: "Av. Libertad 5", zone: "Norte", notes: "Alérgico al gluten", updated_at: now() },
];
const SEED_ORDERS = [
  { id: "o1", order_number: 1, status: "in_kitchen", customer_phone: "600111222", customer_name: "Ana García", customer_address: "C/ Mayor 12", customer_zone: "Centro", payment_method: "cash", total: 12.5, eta_at: new Date(Date.now() + 15 * 60000).toISOString(), created_at: new Date(Date.now() - 10 * 60000).toISOString(), notes: "", rider_id: null },
  { id: "o2", order_number: 2, status: "ready", customer_phone: "600333444", customer_name: "Paco López", customer_address: "Av. Libertad 5", customer_zone: "Norte", payment_method: "card", total: 21.0, eta_at: new Date(Date.now() + 5 * 60000).toISOString(), created_at: new Date(Date.now() - 20 * 60000).toISOString(), notes: "Tocar el timbre", rider_id: null },
];
const SEED_ITEMS = [
  { id: "i1", order_id: "o1", product_id: "p1", name: "Pizza Margarita", price: 9.5, qty: 1, note: null },
  { id: "i2", order_id: "o1", product_id: "p5", name: "Coca-Cola", price: 2.0, qty: 1, note: "Con hielo" },
  { id: "i3", order_id: "o2", product_id: "p2", name: "Pizza Pepperoni", price: 11.0, qty: 1, note: null },
  { id: "i4", order_id: "o2", product_id: "p3", name: "Burger Clásica", price: 8.5, qty: 1, note: "Sin cebolla" },
];
// Initial users — first user is always admin
const SEED_USERS = [
  { id: "u1", email: "admin@demo.com", name: "Administrador", role: "admin", active: true, created_at: now() },
  { id: "u2", email: "cajero@demo.com", name: "Cajero Demo", role: "cashier", active: true, created_at: now() },
  { id: "u3", email: "cocina@demo.com", name: "Cocina Demo", role: "kitchen", active: true, created_at: now() },
];

// ─── STORE ────────────────────────────────────────────────────────────────────
function useStore() {
  const [categories, setCategories] = useState(SEED_CATEGORIES);
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [riders, setRiders] = useState(SEED_RIDERS);
  const [customers, setCustomers] = useState(SEED_CUSTOMERS);
  const [orders, setOrders] = useState(SEED_ORDERS);
  const [orderItems, setOrderItems] = useState(SEED_ITEMS);
  const [nextOrderNum, setNextOrderNum] = useState(3);
  const [users, setUsers] = useState(SEED_USERS);

  return {
    categories, setCategories,
    products, setProducts,
    riders, setRiders,
    customers, setCustomers,
    orders, setOrders,
    orderItems, setOrderItems,
    nextOrderNum, setNextOrderNum,
    users, setUsers,
  };
}

// ─── SWITCH ───────────────────────────────────────────────────────────────────
function Switch({ checked, onChange }) {
  return (
    <label className="switch">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span className="switch-track" />
      <span className="switch-thumb" />
    </label>
  );
}

// ─── DIALOG ───────────────────────────────────────────────────────────────────
function Dialog({ open, onClose, title, children, wide }) {
  if (!open) return null;
  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className={`dialog ${wide ? "dialog-wide" : ""}`}>
        <div className="dialog-header"><div className="dialog-title">{title}</div></div>
        {children}
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────
function LoginPage({ onLogin, users }) {
  const [tab, setTab] = useState("login");
  const [email, setEmail] = useState("admin@demo.com");
  const [password, setPassword] = useState("demo");

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error("Completa todos los campos");
    // In a real app this would validate against a backend
    const found = users.find(u => u.email === email);
    if (!found) return toast.error("Usuario no encontrado");
    if (!found.active) return toast.error("Usuario desactivado");
    onLogin(found);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    toast.success("Cuenta creada. Inicia sesión.");
    setTab("login");
  };

  return (
    <div className="login-screen">
      <div className="login-box">
        <div className="login-logo">
          <div className="login-icon">🚚</div>
          <h1 className="h1">Delivery POS</h1>
          <p className="text-muted" style={{ marginTop: 6, fontSize: 13 }}>Gestión de pedidos a domicilio</p>
        </div>
        <div className="card">
          <div className="card-body">
            <div className="tab-bar mb-4">
              <button className={`tab-btn ${tab === "login" ? "active" : ""}`} onClick={() => setTab("login")}>Acceder</button>
              <button className={`tab-btn ${tab === "signup" ? "active" : ""}`} onClick={() => setTab("signup")}>Crear cuenta</button>
            </div>
            {tab === "login" ? (
              <form onSubmit={handleLogin} className="space-y">
                <div><label className="label">Email</label><input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} /></div>
                <div><label className="label">Contraseña</label><input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} /></div>
                <button type="submit" className="btn btn-primary w-full btn-lg" style={{ marginTop: 8 }}>Entrar</button>
                <p className="text-muted text-sm text-center" style={{ marginTop: 8 }}>Demo: admin@demo.com / demo</p>
              </form>
            ) : (
              <form onSubmit={handleSignup} className="space-y">
                <div><label className="label">Nombre completo</label><input className="input" /></div>
                <div><label className="label">Email</label><input className="input" type="email" /></div>
                <div><label className="label">Contraseña</label><input className="input" type="password" minLength={6} /></div>
                <button type="submit" className="btn btn-primary w-full btn-lg" style={{ marginTop: 8 }}>Crear cuenta</button>
                <p className="text-muted text-sm" style={{ marginTop: 8 }}>El primer usuario registrado es administrador.</p>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── NEW ORDER DIALOG ─────────────────────────────────────────────────────────
function NewOrderDialog({ open, onClose, store }) {
  const { products, categories, customers, orders, orderItems, setOrders, setOrderItems, setCustomers, nextOrderNum, setNextOrderNum } = store;
  const [cat, setCat] = useState("all");
  const [search, setSearch] = useState("");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [zone, setZone] = useState("");
  const [eta, setEta] = useState("30");
  const [payment, setPayment] = useState("cash");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState([]);
  const [foundCustomer, setFoundCustomer] = useState(null);

  useEffect(() => {
    if (!open) return;
    setLines([]); setPhone(""); setName(""); setAddress(""); setZone(""); setEta("30"); setPayment("cash"); setNotes(""); setSearch(""); setCat("all"); setFoundCustomer(null);
  }, [open]);

  useEffect(() => {
    if (phone.length >= 6) {
      const c = customers.find(c => c.phone === phone);
      if (c) { setFoundCustomer(c); setName(c.name || ""); setAddress(c.address || ""); setZone(c.zone || ""); }
      else setFoundCustomer(null);
    } else setFoundCustomer(null);
  }, [phone]);

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase();
    return products.filter(p => p.active && (cat === "all" || p.category_id === cat) && (!s || p.name.toLowerCase().includes(s)));
  }, [products, cat, search]);

  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);

  const addLine = (p) => {
    setLines(prev => {
      const i = prev.findIndex(l => l.product_id === p.id);
      if (i >= 0) { const c = [...prev]; c[i] = { ...c[i], qty: c[i].qty + 1 }; return c; }
      return [...prev, { product_id: p.id, name: p.name, price: Number(p.price), qty: 1 }];
    });
  };

  const save = () => {
    if (!phone.trim()) return toast.error("Falta el teléfono");
    if (lines.length === 0) return toast.error("Añade al menos un producto");
    let customerId = foundCustomer?.id;
    if (!customerId) {
      const nc = { id: uid(), phone, name: name || null, address: address || null, zone: zone || null, notes: "", updated_at: now() };
      setCustomers(cs => [nc, ...cs]);
      customerId = nc.id;
    } else {
      setCustomers(cs => cs.map(c => c.id === customerId ? { ...c, name: name || null, address: address || null, zone: zone || null } : c));
    }
    const etaMin = parseInt(eta) || 0;
    const etaAt = etaMin > 0 ? new Date(Date.now() + etaMin * 60000).toISOString() : null;
    const orderId = uid();
    const order = { id: orderId, order_number: nextOrderNum, status: "pending", customer_id: customerId, customer_phone: phone, customer_name: name || null, customer_address: address || null, customer_zone: zone || null, payment_method: payment, total, eta_minutes: etaMin || null, eta_at: etaAt, notes: notes || null, created_at: now(), rider_id: null };
    setOrders(os => [order, ...os]);
    setNextOrderNum(n => n + 1);
    const items = lines.map(l => ({ id: uid(), order_id: orderId, product_id: l.product_id, name: l.name, price: l.price, qty: l.qty, note: null }));
    setOrderItems(is => [...is, ...items]);
    toast.success("Pedido creado");
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} title="Nuevo pedido" wide>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 360px", minHeight: 0, maxHeight: "calc(92vh - 80px)" }}>
        <div style={{ display: "flex", flexDirection: "column", borderRight: "1px solid var(--card-border)", minHeight: 0 }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--card-border)" }}>
            <div className="search-wrap" style={{ marginBottom: 8 }}>
              <Icon name="search" size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
              <input className="input search-input" placeholder="Buscar producto…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div style={{ display: "flex", gap: 6, overflowX: "auto", paddingBottom: 4 }}>
              <button className={`pill ${cat === "all" ? "active" : ""}`} onClick={() => setCat("all")}>Todo</button>
              {categories.map(c => <button key={c.id} className={`pill ${cat === c.id ? "active" : ""}`} onClick={() => setCat(c.id)}>{c.name}</button>)}
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            {filtered.length === 0 ? <div className="empty">Sin productos disponibles</div> : (
              <div className="grid-auto">
                {filtered.map(p => (
                  <button key={p.id} onClick={() => addLine(p)} style={{ textAlign: "left", padding: "10px 14px", borderRadius: 12, border: "1px solid var(--card-border)", background: "var(--card)", cursor: "pointer", transition: "border-color .15s" }}
                    onMouseEnter={e => e.currentTarget.style.borderColor = "var(--primary)"}
                    onMouseLeave={e => e.currentTarget.style.borderColor = "var(--card-border)"}>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</div>
                    <div style={{ fontSize: 12, color: "var(--gold)", marginTop: 3, fontWeight: 600 }}>{fmtEUR(p.price)}</div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", background: "var(--secondary)", minHeight: 0 }}>
          <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--card-border)", overflowY: "auto" }}>
            <div className="space-y-sm">
              <div>
                <label className="label">Teléfono cliente</label>
                <input className="input" value={phone} onChange={e => setPhone(e.target.value)} placeholder="600 000 000" />
                {foundCustomer && <div style={{ fontSize: 11, color: "var(--primary)", marginTop: 3 }}>✓ Cliente existente</div>}
              </div>
              <div className="grid-2">
                <div><label className="label">Nombre</label><input className="input" value={name} onChange={e => setName(e.target.value)} /></div>
                <div><label className="label">Zona</label><input className="input" value={zone} onChange={e => setZone(e.target.value)} /></div>
              </div>
              <div><label className="label">Dirección</label><input className="input" value={address} onChange={e => setAddress(e.target.value)} /></div>
              <div className="grid-2">
                <div><label className="label">Tiempo (min)</label><input className="input" type="number" value={eta} onChange={e => setEta(e.target.value)} /></div>
                <div>
                  <label className="label">Pago</label>
                  <select className="select" value={payment} onChange={e => setPayment(e.target.value)}>
                    <option value="cash">Efectivo</option>
                    <option value="card">Tarjeta</option>
                    <option value="transfer">Transferencia</option>
                    <option value="pending">Pendiente</option>
                  </select>
                </div>
              </div>
              <div><label className="label">Notas</label><textarea className="textarea" rows={2} value={notes} onChange={e => setNotes(e.target.value)} /></div>
            </div>
          </div>
          <div style={{ flex: 1, overflowY: "auto", padding: "12px 16px" }}>
            {lines.length === 0 ? (
              <div className="empty" style={{ padding: "32px 16px" }}>
                <Icon name="bag" size={32} style={{ opacity: 0.3, display: "block", margin: "0 auto 8px" }} />
                Añade productos
              </div>
            ) : lines.map((l, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--card)", padding: "8px 10px", borderRadius: 10, border: "1px solid var(--card-border)", marginBottom: 6 }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.name}</div>
                  <div style={{ fontSize: 11, color: "var(--muted)" }}>{fmtEUR(l.price)}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <button className="btn btn-ghost btn-icon" onClick={() => setLines(p => p.map((x, j) => j === i ? { ...x, qty: Math.max(1, x.qty - 1) } : x))}><Icon name="minus" size={12} /></button>
                  <span style={{ width: 20, textAlign: "center", fontSize: 13 }}>{l.qty}</span>
                  <button className="btn btn-ghost btn-icon" onClick={() => setLines(p => p.map((x, j) => j === i ? { ...x, qty: x.qty + 1 } : x))}><Icon name="plus" size={12} /></button>
                  <button className="btn btn-destructive btn-icon" onClick={() => setLines(p => p.filter((_, j) => j !== i))}><Icon name="trash" size={12} /></button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid var(--card-border)", padding: "14px 16px", background: "var(--card)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 }}>
              <span style={{ color: "var(--muted)", fontSize: 13 }}>Total</span>
              <span style={{ fontFamily: "Fraunces, serif", fontSize: "1.5rem", color: "var(--primary)", fontWeight: 600 }}>{fmtEUR(total)}</span>
            </div>
            <button className="btn btn-primary w-full btn-lg" onClick={save}>Crear pedido</button>
          </div>
        </div>
      </div>
    </Dialog>
  );
}

// ─── ORDERS PAGE ──────────────────────────────────────────────────────────────
function OrdersPage({ store, onView }) {
  const { orders, setOrders } = store;
  const [filter, setFilter] = useState("active");
  const [newOpen, setNewOpen] = useState(false);

  const filtered = orders.filter(o => {
    if (filter === "active") return !["delivered", "cancelled"].includes(o.status);
    if (filter === "all") return true;
    return o.status === filter;
  });

  const setStatus = (id, status) => {
    setOrders(os => os.map(o => o.id === id ? { ...o, status, ...(status === "delivered" ? { delivered_at: now() } : {}) } : o));
  };

  const FILTERS = [{ v: "active", l: "Activos" }, ...STATUSES.map(s => ({ v: s, l: STATUS_LABEL[s] })), { v: "all", l: "Todos" }];

  return (
    <div className="page">
      <div className="flex-between mb-6">
        <div>
          <h1 className="h1">Pedidos</h1>
          <p className="text-muted" style={{ fontSize: 12, marginTop: 4 }}>Gestión en tiempo real</p>
        </div>
        <button className="btn btn-primary btn-lg" onClick={() => setNewOpen(true)}><Icon name="plus" size={14} /> Nuevo pedido</button>
      </div>

      <div className="pills">
        {FILTERS.map(t => <button key={t.v} className={`pill ${filter === t.v ? "active" : ""}`} onClick={() => setFilter(t.v)}>{t.l}</button>)}
      </div>

      {filtered.length === 0 ? <div className="empty">No hay pedidos.</div> : (
        <div className="orders-grid">
          {filtered.map(o => {
            const rider = store.riders.find(r => r.id === o.rider_id);
            return (
              <div key={o.id} className="order-card">
                <div className="order-card-head">
                  <span className="order-number">#{o.order_number}</span>
                  <span className={`badge badge-${o.status}`}>{STATUS_LABEL[o.status]}</span>
                </div>
                <div className="order-card-body">
                  <div className="flex-center gap-2 mb-2">
                    <Icon name="phone" size={12} style={{ color: "var(--muted)" }} />
                    <span style={{ fontSize: 13, fontWeight: 500 }}>{o.customer_name || o.customer_phone}</span>
                  </div>
                  {o.customer_address && <div className="flex-center gap-2 mb-1 text-muted text-sm"><Icon name="map" size={11} />{o.customer_address}{o.customer_zone ? ` · ${o.customer_zone}` : ""}</div>}
                  {o.eta_at && <div className="flex-center gap-2 text-muted text-sm"><Icon name="clock" size={11} />ETA {fmtTime(o.eta_at)}</div>}
                  {rider && <div style={{ marginTop: 6, fontSize: 12, color: "var(--primary)" }}>🚴 {rider.name}</div>}
                </div>
                <div className="order-card-footer">
                  <span style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--primary)" }}>{fmtEUR(o.total)}</span>
                  <div style={{ display: "flex", gap: 6 }}>
                    <button className="btn btn-outline btn-sm" onClick={() => onView(o.id)}>Ver</button>
                    {o.status !== "delivered" && o.status !== "cancelled" && (
                      <select className="select" style={{ width: "auto", fontSize: 12, padding: "4px 8px" }} value={o.status} onChange={e => setStatus(o.id, e.target.value)}>
                        {STATUSES.filter(s => s !== "cancelled" || o.status === "pending").map(s => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                      </select>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <NewOrderDialog open={newOpen} onClose={() => setNewOpen(false)} store={store} />
    </div>
  );
}

// ─── ORDER DETAIL PAGE ────────────────────────────────────────────────────────
function OrderDetailPage({ store, orderId, onBack }) {
  const { orders, orderItems, setOrders, riders, setOrderItems } = store;
  const order = orders.find(o => o.id === orderId);
  if (!order) return <div className="page"><button className="btn btn-ghost" onClick={onBack}><Icon name="arrow_left" size={14}/> Volver</button><p>Pedido no encontrado.</p></div>;
  const items = orderItems.filter(i => i.order_id === orderId);
  const rider = riders.find(r => r.id === order.rider_id);

  const setStatus = (status) => setOrders(os => os.map(o => o.id === orderId ? { ...o, status, ...(status === "delivered" ? { delivered_at: now() } : {}) } : o));
  const setRider = (rider_id) => setOrders(os => os.map(o => o.id === orderId ? { ...o, rider_id: rider_id || null } : o));

  return (
    <div className="page page-sm">
      <button className="btn btn-ghost mb-4" onClick={onBack}><Icon name="arrow_left" size={14}/> Volver</button>
      <div className="flex-between mb-6">
        <div>
          <h1 className="h1">Pedido #{order.order_number}</h1>
          <p className="text-muted" style={{ fontSize: 12, marginTop: 4 }}>{fmtDate(order.created_at)}</p>
        </div>
        <span className={`badge badge-${order.status}`} style={{ fontSize: 12, padding: "4px 12px" }}>{STATUS_LABEL[order.status]}</span>
      </div>

      <div className="cols-2 mb-4">
        <div className="card card-body space-y-sm">
          <div className="h2 mb-2">Cliente</div>
          <div><span className="text-muted text-sm">Nombre: </span>{order.customer_name || "—"}</div>
          <div><span className="text-muted text-sm">Teléfono: </span>{order.customer_phone}</div>
          <div><span className="text-muted text-sm">Dirección: </span>{order.customer_address || "—"}</div>
          <div><span className="text-muted text-sm">Zona: </span>{order.customer_zone || "—"}</div>
          {order.notes && <div style={{ borderTop: "1px solid var(--card-border)", paddingTop: 8, marginTop: 8, fontSize: 12, color: "var(--muted)" }}>📝 {order.notes}</div>}
        </div>
        <div className="card card-body space-y-sm">
          <div className="h2 mb-2">Entrega</div>
          <div><span className="text-muted text-sm">Pago: </span>{PAY_LABEL[order.payment_method]}</div>
          {order.eta_at && <div><span className="text-muted text-sm">ETA: </span>{fmtTime(order.eta_at)}</div>}
          <div>
            <label className="label">Repartidor</label>
            <select className="select" value={order.rider_id || ""} onChange={e => setRider(e.target.value)}>
              <option value="">Sin asignar</option>
              {riders.filter(r => r.active).map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          </div>
          <div>
            <label className="label">Estado</label>
            <select className="select" value={order.status} onChange={e => setStatus(e.target.value)}>
              {STATUSES.map(s => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="card overflow-hidden">
        <table>
          <thead><tr><th>Producto</th><th style={{ textAlign: "center" }}>Cant.</th><th style={{ textAlign: "right" }}>Precio</th><th style={{ textAlign: "right" }}>Total</th></tr></thead>
          <tbody>
            {items.map(i => (
              <tr key={i.id}>
                <td>{i.name}{i.note && <span className="text-muted text-xs" style={{ marginLeft: 8 }}>{i.note}</span>}</td>
                <td style={{ textAlign: "center" }}>{i.qty}</td>
                <td style={{ textAlign: "right" }}>{fmtEUR(i.price)}</td>
                <td style={{ textAlign: "right", fontWeight: 500 }}>{fmtEUR(i.price * i.qty)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot><tr><td colSpan={3} style={{ fontWeight: 600 }}>Total</td><td style={{ textAlign: "right", fontFamily: "Fraunces, serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--primary)" }}>{fmtEUR(order.total)}</td></tr></tfoot>
        </table>
      </div>
    </div>
  );
}

// ─── KITCHEN PAGE ─────────────────────────────────────────────────────────────
function KitchenPage({ store }) {
  const { orders, orderItems, setOrders } = store;
  const cols = [
    { status: "pending", label: "Pendiente" },
    { status: "in_kitchen", label: "En cocina" },
    { status: "ready", label: "Listo" },
  ];
  const active = orders.filter(o => ["pending","in_kitchen","ready"].includes(o.status));
  const bump = (id, next) => setOrders(os => os.map(o => o.id === id ? { ...o, status: next } : o));

  return (
    <div className="page" style={{ maxWidth: "none" }}>
      <div className="flex-center gap-3 mb-6"><Icon name="chef" size={22} style={{ color: "var(--primary)" }} /><h1 className="h1">Cocina</h1></div>
      <div className="cols-3">
        {cols.map(col => {
          const colOrders = active.filter(o => o.status === col.status);
          return (
            <div key={col.status}>
              <div className="col-header">
                <span style={{ fontWeight: 600, fontSize: 14 }}>{col.label}</span>
                <span className="col-count">{colOrders.length}</span>
              </div>
              <div className="col-bg" style={{ minHeight: 200 }}>
                {colOrders.length === 0 ? <div className="empty" style={{ padding: "24px 8px" }}>Vacío</div> : colOrders.map(o => {
                  const items = orderItems.filter(i => i.order_id === o.id);
                  return (
                    <div key={o.id} className="card card-body mb-3">
                      <div className="flex-between mb-2">
                        <span className="order-number">#{o.order_number}</span>
                        <span className="text-muted text-xs">{fmtTime(o.created_at)}</span>
                      </div>
                      {o.customer_name && <div className="text-sm text-muted mb-2">{o.customer_name}</div>}
                      <ul style={{ listStyle: "none", marginBottom: 10 }}>
                        {items.map(i => (
                          <li key={i.id} style={{ display: "flex", justifyContent: "space-between", fontSize: 12, padding: "3px 0", borderBottom: "1px solid var(--card-border)" }}>
                            <span>{i.name}{i.note && <span className="text-muted" style={{ marginLeft: 6 }}>({i.note})</span>}</span>
                            <span style={{ fontWeight: 600 }}>×{i.qty}</span>
                          </li>
                        ))}
                      </ul>
                      {col.status === "pending" && <button className="btn btn-primary w-full btn-sm" onClick={() => bump(o.id, "in_kitchen")}>→ Cocina</button>}
                      {col.status === "in_kitchen" && <button className="btn btn-gold w-full btn-sm" onClick={() => bump(o.id, "ready")}>→ Listo</button>}
                      {col.status === "ready" && <button className="btn btn-outline w-full btn-sm" onClick={() => bump(o.id, "out_for_delivery")}>→ En reparto</button>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── DELIVERY PAGE ────────────────────────────────────────────────────────────
function DeliveryPage({ store }) {
  const { orders, setOrders, riders } = store;
  const active = orders.filter(o => ["ready","out_for_delivery"].includes(o.status));
  const setRider = (id, rider_id) => setOrders(os => os.map(o => o.id === id ? { ...o, rider_id } : o));
  const deliver = (id) => setOrders(os => os.map(o => o.id === id ? { ...o, status: "delivered", delivered_at: now() } : o));

  return (
    <div className="page" style={{ maxWidth: "none" }}>
      <div className="flex-center gap-3 mb-6"><Icon name="bike" size={22} style={{ color: "var(--primary)" }} /><h1 className="h1">Reparto</h1></div>
      <div className="cols-2">
        {[{ status: "ready", label: "Listos para salir" }, { status: "out_for_delivery", label: "En ruta" }].map(col => {
          const colOrders = active.filter(o => o.status === col.status);
          return (
            <div key={col.status}>
              <div className="col-header">
                <span style={{ fontWeight: 600, fontSize: 14 }}>{col.label}</span>
                <span className="col-count">{colOrders.length}</span>
              </div>
              <div className="col-bg" style={{ minHeight: 200 }}>
                {colOrders.length === 0 ? <div className="empty" style={{ padding: "24px 8px" }}>Sin pedidos</div> : colOrders.map(o => {
                  const rider = riders.find(r => r.id === o.rider_id);
                  return (
                    <div key={o.id} className="card card-body mb-3">
                      <div className="flex-between mb-2">
                        <span className="order-number">#{o.order_number}</span>
                        {o.eta_at && <span className="text-muted text-xs flex-center gap-1"><Icon name="clock" size={10} />{fmtTime(o.eta_at)}</span>}
                      </div>
                      <div className="font-medium text-sm mb-1">{o.customer_name || o.customer_phone}</div>
                      {o.customer_address && <div className="text-muted text-xs mb-2">{o.customer_address}{o.customer_zone ? ` · ${o.customer_zone}` : ""}</div>}
                      <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                        <select className="select" style={{ flex: 1 }} value={o.rider_id || ""} onChange={e => setRider(o.id, e.target.value || null)}>
                          <option value="">Sin repartidor</option>
                          {riders.filter(r => r.active).map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                        </select>
                      </div>
                      {col.status === "ready" && <button className="btn btn-primary w-full btn-sm" onClick={() => setOrders(os => os.map(x => x.id === o.id ? { ...x, status: "out_for_delivery" } : x))}>→ En ruta</button>}
                      {col.status === "out_for_delivery" && <button className="btn btn-gold w-full btn-sm" onClick={() => deliver(o.id)}>✓ Entregado</button>}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── CUSTOMERS PAGE ───────────────────────────────────────────────────────────
function CustomersPage({ store }) {
  const { customers, setCustomers, orders } = store;
  const [search, setSearch] = useState("");
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ phone: "", name: "", address: "", zone: "", notes: "" });

  const filtered = useMemo(() => {
    const s = search.toLowerCase();
    return customers.filter(c => !s || [c.name, c.phone, c.address, c.zone].some(f => f?.toLowerCase().includes(s)));
  }, [customers, search]);

  const openEdit = (c) => { setEditing(c); setForm(c ? { phone: c.phone, name: c.name || "", address: c.address || "", zone: c.zone || "", notes: c.notes || "" } : { phone: "", name: "", address: "", zone: "", notes: "" }); setEditOpen(true); };

  const save = () => {
    if (!form.phone) return toast.error("Teléfono obligatorio");
    if (editing) {
      setCustomers(cs => cs.map(c => c.id === editing.id ? { ...c, ...form, updated_at: now() } : c));
    } else {
      setCustomers(cs => [{ id: uid(), ...form, updated_at: now() }, ...cs]);
    }
    toast.success("Guardado"); setEditOpen(false);
  };

  const remove = (id) => { if (!confirm("¿Eliminar cliente?")) return; setCustomers(cs => cs.filter(c => c.id !== id)); };

  return (
    <div className="page page-sm">
      <div className="flex-between mb-6">
        <div className="flex-center gap-3"><Icon name="users" size={22} style={{ color: "var(--primary)" }} /><h1 className="h1">Clientes</h1></div>
        <button className="btn btn-primary" onClick={() => openEdit(null)}><Icon name="plus" size={14} /> Nuevo</button>
      </div>
      <div className="search-wrap">
        <Icon name="search" size={14} className="search-icon" style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--muted)" }} />
        <input className="input search-input" placeholder="Buscar cliente…" value={search} onChange={e => setSearch(e.target.value)} />
      </div>
      <div className="card overflow-hidden">
        {filtered.length === 0 ? <div className="empty">Sin clientes</div> : (
          <ul style={{ listStyle: "none" }}>
            {filtered.map((c, i) => (
              <li key={c.id} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, borderTop: i > 0 ? "1px solid var(--card-border)" : "none" }}>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="font-medium">{c.name || "Sin nombre"}</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 12px", marginTop: 4, color: "var(--muted)", fontSize: 12 }}>
                    <span className="flex-center gap-1"><Icon name="phone" size={11} />{c.phone}</span>
                    {c.address && <span className="flex-center gap-1"><Icon name="map" size={11} />{c.address}{c.zone ? ` · ${c.zone}` : ""}</span>}
                  </div>
                </div>
                <button className="btn btn-ghost btn-icon" onClick={() => openEdit(c)}><Icon name="pencil" size={14} /></button>
                <button className="btn btn-destructive btn-icon" onClick={() => remove(c.id)}><Icon name="trash" size={14} /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} title={editing ? "Editar cliente" : "Nuevo cliente"}>
        <div className="dialog-body space-y">
          <div><label className="label">Teléfono</label><input className="input" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} /></div>
          <div><label className="label">Nombre</label><input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
          <div><label className="label">Dirección</label><input className="input" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} /></div>
          <div><label className="label">Zona</label><input className="input" value={form.zone} onChange={e => setForm(f => ({ ...f, zone: e.target.value }))} /></div>
          <div><label className="label">Notas</label><textarea className="textarea" rows={2} value={form.notes} onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} /></div>
        </div>
        <div className="dialog-footer">
          <button className="btn btn-outline" onClick={() => setEditOpen(false)}>Cancelar</button>
          <button className="btn btn-primary" onClick={save}>Guardar</button>
        </div>
      </Dialog>
    </div>
  );
}

// ─── PRODUCTS PAGE ────────────────────────────────────────────────────────────
function ProductsPage({ store }) {
  const { products, setProducts, categories, setCategories } = store;
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: "", ref: "", price: "", category_id: "" });
  const [newCat, setNewCat] = useState("");
  const [importOpen, setImportOpen] = useState(false);

  const openEdit = (p) => {
    setEditing(p);
    setForm({ name: p?.name || "", ref: p?.ref || "", price: p?.price?.toString() || "", category_id: p?.category_id || "" });
    setEditOpen(true);
  };

  const save = () => {
    if (!form.name) return toast.error("Nombre obligatorio");
    const payload = { name: form.name, ref: form.ref || null, price: parseFloat(form.price) || 0, category_id: form.category_id || null };
    if (editing) {
      setProducts(ps => ps.map(p => p.id === editing.id ? { ...p, ...payload } : p));
    } else {
      setProducts(ps => [...ps, { id: uid(), active: true, ...payload }]);
    }
    toast.success("Guardado"); setEditOpen(false);
  };

  const remove = (id) => { if (!confirm("¿Eliminar producto?")) return; setProducts(ps => ps.filter(p => p.id !== id)); };
  const toggleActive = (p) => setProducts(ps => ps.map(x => x.id === p.id ? { ...x, active: !x.active } : x));
  const addCat = () => { if (!newCat.trim()) return; setCategories(cs => [...cs, { id: uid(), name: newCat.trim(), sort_order: cs.length + 1 }]); setNewCat(""); };
  const delCat = (id) => { if (!confirm("¿Eliminar categoría?")) return; setCategories(cs => cs.filter(c => c.id !== id)); };

  return (
    <div className="page">
      <div className="flex-between mb-6">
        <div className="flex-center gap-3"><Icon name="package" size={22} style={{ color: "var(--primary)" }} /><h1 className="h1">Productos</h1></div>
        <div style={{ display: "flex", gap: 8 }}>
          <button className="btn btn-outline" onClick={() => setImportOpen(true)}><Icon name="upload" size={14} /> Importar JSON</button>
          <button className="btn btn-primary" onClick={() => openEdit(null)}><Icon name="plus" size={14} /> Nuevo</button>
        </div>
      </div>

      <section className="mb-6">
        <h2 className="h2 mb-3 flex-center gap-2"><Icon name="tag" size={14} style={{ color: "var(--gold)" }} /> Categorías</h2>
        <div className="card card-body">
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
            {categories.map(c => (
              <span key={c.id} className="tag">
                {c.name}
                <button onClick={() => delCat(c.id)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--muted)", display: "flex" }}><Icon name="trash" size={11} /></button>
              </span>
            ))}
            {!categories.length && <span className="text-muted text-sm">Sin categorías</span>}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <input className="input" placeholder="Nueva categoría" value={newCat} onChange={e => setNewCat(e.target.value)} onKeyDown={e => e.key === "Enter" && addCat()} />
            <button className="btn btn-primary" onClick={addCat}>Añadir</button>
          </div>
        </div>
      </section>

      <div className="card overflow-hidden">
        {products.length === 0 ? <div className="empty">Sin productos. Añade productos o importa desde JSON.</div> : (
          <table>
            <thead><tr><th>Producto</th><th>Categoría</th><th style={{ textAlign: "right" }}>Precio</th><th style={{ textAlign: "center" }}>Activo</th><th></th></tr></thead>
            <tbody>
              {products.map(p => (
                <tr key={p.id}>
                  <td>{p.name}{p.ref && <span style={{ marginLeft: 8, fontSize: 11, color: "var(--muted)" }}>{p.ref}</span>}</td>
                  <td style={{ color: "var(--muted)" }}>{categories.find(c => c.id === p.category_id)?.name || "—"}</td>
                  <td style={{ textAlign: "right", fontWeight: 500 }}>{fmtEUR(p.price)}</td>
                  <td style={{ textAlign: "center" }}><Switch checked={p.active} onChange={() => toggleActive(p)} /></td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn btn-ghost btn-icon" onClick={() => openEdit(p)}><Icon name="pencil" size={14} /></button>
                    <button className="btn btn-destructive btn-icon" onClick={() => remove(p.id)}><Icon name="trash" size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} title={editing ? "Editar producto" : "Nuevo producto"}>
        <div className="dialog-body space-y">
          <div><label className="label">Nombre</label><input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} /></div>
          <div className="grid-2">
            <div><label className="label">Referencia</label><input className="input" value={form.ref} onChange={e => setForm(f => ({ ...f, ref: e.target.value }))} /></div>
            <div><label className="label">Precio</label><input className="input" type="number" step="0.01" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} /></div>
          </div>
          <div>
            <label className="label">Categoría</label>
            <select className="select" value={form.category_id || "_none"} onChange={e => setForm(f => ({ ...f, category_id: e.target.value === "_none" ? "" : e.target.value }))}>
              <option value="_none">Sin categoría</option>
              {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
        </div>
        <div className="dialog-footer">
          <button className="btn btn-outline" onClick={() => setEditOpen(false)}>Cancelar</button>
          <button className="btn btn-primary" onClick={save}>Guardar</button>
        </div>
      </Dialog>

      <ImportDialog open={importOpen} onClose={() => setImportOpen(false)} store={store} />
    </div>
  );
}

// ─── IMPORT DIALOG ────────────────────────────────────────────────────────────
function ImportDialog({ open, onClose, store }) {
  const { setProducts, setCategories, categories } = store;
  const [raw, setRaw] = useState("");
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = { current: null };

  const EXAMPLE = JSON.stringify([
    { name: "Pizza Carbonara", price: 12.5, category: "Pizzas", ref: "P03" },
    { name: "Burger Doble", price: 13.0, category: "Hamburguesas" },
    { name: "Sprite", price: 2.0, category: "Bebidas" },
  ], null, 2);

  const parse = (text) => {
    setError("");
    try {
      const data = JSON.parse(text);
      if (!Array.isArray(data)) throw new Error("El JSON debe ser un array []");
      const items = data.map((item, idx) => {
        if (!item.name) throw new Error(`Item ${idx + 1}: falta "name"`);
        return {
          id: uid(),
          name: String(item.name),
          price: parseFloat(item.price) || 0,
          ref: item.ref || null,
          category: item.category || null,
          active: true,
        };
      });
      setPreview(items);
    } catch (e) {
      setError(e.message);
      setPreview(null);
    }
  };

  const handleText = (text) => { setRaw(text); if (text.trim()) parse(text); else setPreview(null); };

  const handleFile = (file) => {
    const reader = new FileReader();
    reader.onload = e => { const t = e.target.result; setRaw(t); parse(t); };
    reader.readAsText(file);
  };

  const onDrop = (e) => { e.preventDefault(); setDragOver(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); };

  const doImport = () => {
    if (!preview) return;
    // Resolve / create categories
    const catMap = { ...Object.fromEntries(categories.map(c => [c.name.toLowerCase(), c.id])) };
    const newCats = [];
    preview.forEach(item => {
      if (item.category && !catMap[item.category.toLowerCase()]) {
        const id = uid();
        catMap[item.category.toLowerCase()] = id;
        newCats.push({ id, name: item.category, sort_order: 99 });
      }
    });
    if (newCats.length) setCategories(cs => [...cs, ...newCats]);
    const products = preview.map(item => ({
      id: item.id,
      name: item.name,
      price: item.price,
      ref: item.ref,
      category_id: item.category ? catMap[item.category.toLowerCase()] || null : null,
      active: true,
    }));
    setProducts(ps => [...ps, ...products]);
    toast.success(`${products.length} productos importados${newCats.length ? ` · ${newCats.length} categorías nuevas` : ""}`);
    onClose();
    setRaw(""); setPreview(null); setError("");
  };

  const downloadExample = () => {
    const blob = new Blob([EXAMPLE], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "productos-ejemplo.json"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Dialog open={open} onClose={onClose} title="Importar productos desde JSON" wide>
      <div className="dialog-body space-y">
        {/* Info banner */}
        <div style={{ background: "oklch(0.6 0.14 230 / 0.08)", border: "1px solid oklch(0.6 0.14 230 / 0.25)", borderRadius: 10, padding: "12px 16px", fontSize: 12, color: "oklch(0.45 0.14 230)" }}>
          <div className="flex-center gap-2 mb-1"><Icon name="info" size={13} /><strong>Formato esperado</strong></div>
          Array de objetos con campos: <code>name</code> (obligatorio), <code>price</code>, <code>category</code>, <code>ref</code>.
          Las categorías se crean automáticamente si no existen.
          <button className="btn btn-sm" style={{ marginLeft: 12, fontSize: 11, color: "oklch(0.45 0.14 230)", border: "1px solid oklch(0.6 0.14 230 / 0.4)", background: "none" }} onClick={downloadExample}>
            <Icon name="download" size={11} /> Descargar ejemplo
          </button>
        </div>

        {/* Drop zone */}
        <div
          className={`drop-zone ${dragOver ? "drag-over" : ""}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={onDrop}
          onClick={() => { const i = document.createElement("input"); i.type = "file"; i.accept = ".json,application/json"; i.onchange = e => e.target.files[0] && handleFile(e.target.files[0]); i.click(); }}
        >
          <Icon name="upload" size={28} style={{ color: "var(--muted)", display: "block", margin: "0 auto 8px" }} />
          <div style={{ fontSize: 13, fontWeight: 500 }}>Arrastra un .json aquí o haz clic para seleccionar</div>
          <div className="text-muted text-sm" style={{ marginTop: 4 }}>o pega el JSON abajo</div>
        </div>

        <div>
          <label className="label">JSON directo</label>
          <textarea className="textarea" rows={6} value={raw} onChange={e => handleText(e.target.value)} placeholder={'[\n  { "name": "Pizza Margarita", "price": 9.5, "category": "Pizzas" }\n]'} style={{ fontFamily: "monospace", fontSize: 12 }} />
        </div>

        {error && <div style={{ background: "oklch(0.55 0.2 27 / 0.1)", border: "1px solid oklch(0.55 0.2 27 / 0.3)", borderRadius: 8, padding: "10px 14px", fontSize: 12, color: "var(--destructive)" }}>⚠ {error}</div>}

        {preview && (
          <div>
            <div className="label" style={{ marginBottom: 8 }}>Vista previa — {preview.length} productos</div>
            <div className="card overflow-hidden" style={{ maxHeight: 220, overflowY: "auto" }}>
              <table>
                <thead><tr><th>Nombre</th><th>Categoría</th><th style={{ textAlign: "right" }}>Precio</th></tr></thead>
                <tbody>
                  {preview.map(p => (
                    <tr key={p.id}>
                      <td>{p.name}{p.ref && <span className="text-muted text-xs" style={{ marginLeft: 8 }}>{p.ref}</span>}</td>
                      <td className="text-muted">{p.category || "—"}</td>
                      <td style={{ textAlign: "right" }}>{fmtEUR(p.price)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
      <div className="dialog-footer">
        <button className="btn btn-outline" onClick={onClose}>Cancelar</button>
        <button className="btn btn-primary" onClick={doImport} disabled={!preview || preview.length === 0}>
          <Icon name="download" size={14} /> Importar {preview ? `(${preview.length})` : ""}
        </button>
      </div>
    </Dialog>
  );
}

// ─── RIDERS PAGE ──────────────────────────────────────────────────────────────
function RidersPage({ store }) {
  const { riders, setRiders } = store;
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const add = () => {
    if (!name.trim()) return;
    setRiders(rs => [...rs, { id: uid(), name: name.trim(), phone: phone || null, active: true }]);
    setName(""); setPhone("");
    toast.success("Repartidor añadido");
  };
  const toggle = (r) => setRiders(rs => rs.map(x => x.id === r.id ? { ...x, active: !x.active } : x));
  const remove = (id) => { if (!confirm("¿Eliminar repartidor?")) return; setRiders(rs => rs.filter(r => r.id !== id)); };

  return (
    <div className="page page-xs">
      <div className="flex-center gap-3 mb-6"><Icon name="usercog" size={22} style={{ color: "var(--primary)" }} /><h1 className="h1">Repartidores</h1></div>
      <div className="card card-body mb-6">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 180px auto", gap: 8 }}>
          <input className="input" placeholder="Nombre" value={name} onChange={e => setName(e.target.value)} onKeyDown={e => e.key === "Enter" && add()} />
          <input className="input" placeholder="Teléfono" value={phone} onChange={e => setPhone(e.target.value)} />
          <button className="btn btn-primary" onClick={add}><Icon name="plus" size={14} /> Añadir</button>
        </div>
      </div>
      <div className="card overflow-hidden">
        {riders.length === 0 ? <div className="empty">Sin repartidores</div> : (
          <ul style={{ listStyle: "none" }}>
            {riders.map((r, i) => (
              <li key={r.id} style={{ padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, borderTop: i > 0 ? "1px solid var(--card-border)" : "none" }}>
                <div style={{ flex: 1 }}>
                  <div className="font-medium">{r.name}</div>
                  {r.phone && <div className="text-muted text-sm" style={{ marginTop: 2 }}>{r.phone}</div>}
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
                  <span className="text-muted">{r.active ? "Activo" : "Inactivo"}</span>
                  <Switch checked={r.active} onChange={() => toggle(r)} />
                </div>
                <button className="btn btn-destructive btn-icon" onClick={() => remove(r.id)}><Icon name="trash" size={14} /></button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// ─── USERS PAGE (admin only) ──────────────────────────────────────────────────
function UsersPage({ store, currentUser }) {
  const { users, setUsers } = store;
  const [editOpen, setEditOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ email: "", name: "", role: "cashier", active: true });

  const openEdit = (u) => {
    setEditing(u);
    setForm(u ? { email: u.email, name: u.name || "", role: u.role, active: u.active } : { email: "", name: "", role: "cashier", active: true });
    setEditOpen(true);
  };

  const save = () => {
    if (!form.email) return toast.error("Email obligatorio");
    if (editing) {
      // Prevent removing last admin
      const admins = users.filter(u => u.role === "admin" && u.active);
      if (editing.role === "admin" && form.role !== "admin" && admins.length <= 1)
        return toast.error("Debe haber al menos un administrador activo");
      setUsers(us => us.map(u => u.id === editing.id ? { ...u, ...form } : u));
    } else {
      setUsers(us => [...us, { id: uid(), created_at: now(), ...form }]);
    }
    toast.success("Usuario guardado"); setEditOpen(false);
  };

  const remove = (u) => {
    if (u.id === currentUser.id) return toast.error("No puedes eliminarte a ti mismo");
    const admins = users.filter(x => x.role === "admin" && x.active);
    if (u.role === "admin" && admins.length <= 1) return toast.error("Debe haber al menos un administrador");
    if (!confirm(`¿Eliminar usuario ${u.email}?`)) return;
    setUsers(us => us.filter(x => x.id !== u.id));
  };

  const toggleActive = (u) => {
    if (u.id === currentUser.id) return toast.error("No puedes desactivarte a ti mismo");
    const admins = users.filter(x => x.role === "admin" && x.active);
    if (u.role === "admin" && u.active && admins.length <= 1) return toast.error("Debe haber al menos un administrador activo");
    setUsers(us => us.map(x => x.id === u.id ? { ...x, active: !x.active } : x));
  };

  const roleInfo = Object.fromEntries(ROLES.map(r => [r.id, r]));

  return (
    <div className="page page-sm">
      <div className="flex-between mb-6">
        <div className="flex-center gap-3">
          <Icon name="shield" size={22} style={{ color: "var(--primary)" }} />
          <div>
            <h1 className="h1">Usuarios y roles</h1>
            <p className="text-muted" style={{ fontSize: 12, marginTop: 2 }}>Gestión de acceso al sistema</p>
          </div>
        </div>
        <button className="btn btn-primary" onClick={() => openEdit(null)}><Icon name="plus" size={14} /> Nuevo usuario</button>
      </div>

      {/* Roles reference card */}
      <div className="card card-body mb-6">
        <div className="h2 mb-3 flex-center gap-2"><Icon name="info" size={14} style={{ color: "var(--gold)" }} /> Roles disponibles</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 10 }}>
          {ROLES.map(r => (
            <div key={r.id} style={{ padding: "10px 14px", borderRadius: 10, border: "1px solid var(--card-border)", background: "var(--secondary)" }}>
              <div style={{ marginBottom: 6 }}><span className={`role-${r.id}`}>{r.label}</span></div>
              <div className="text-muted text-xs">{r.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Users table */}
      <div className="card overflow-hidden">
        {users.length === 0 ? <div className="empty">Sin usuarios</div> : (
          <table>
            <thead><tr><th>Usuario</th><th>Rol</th><th style={{ textAlign: "center" }}>Estado</th><th></th></tr></thead>
            <tbody>
              {users.map(u => (
                <tr key={u.id} style={{ opacity: u.active ? 1 : 0.55 }}>
                  <td>
                    <div className="font-medium">{u.name || u.email}</div>
                    <div className="text-muted text-xs">{u.email}</div>
                  </td>
                  <td><span className={`role-${u.role}`}>{roleInfo[u.role]?.label || u.role}</span></td>
                  <td style={{ textAlign: "center" }}>
                    <Switch checked={u.active} onChange={() => toggleActive(u)} />
                  </td>
                  <td style={{ textAlign: "right" }}>
                    <button className="btn btn-ghost btn-icon" onClick={() => openEdit(u)}><Icon name="pencil" size={14} /></button>
                    {u.id !== currentUser.id && (
                      <button className="btn btn-destructive btn-icon" onClick={() => remove(u)}><Icon name="trash" size={14} /></button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <Dialog open={editOpen} onClose={() => setEditOpen(false)} title={editing ? "Editar usuario" : "Nuevo usuario"}>
        <div className="dialog-body space-y">
          <div><label className="label">Nombre</label><input className="input" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Nombre completo" /></div>
          <div><label className="label">Email</label><input className="input" type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} /></div>
          <div>
            <label className="label">Rol</label>
            <select className="select" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
              {ROLES.map(r => <option key={r.id} value={r.id}>{r.label} — {r.desc}</option>)}
            </select>
          </div>
          {editing && (
            <div className="flex-center gap-3">
              <Switch checked={form.active} onChange={v => setForm(f => ({ ...f, active: v }))} />
              <span className="text-sm">{form.active ? "Activo" : "Inactivo"}</span>
            </div>
          )}
          {/* Role permissions summary */}
          <div style={{ background: "var(--secondary)", borderRadius: 10, padding: "10px 14px", fontSize: 12 }}>
            <div className="text-muted" style={{ marginBottom: 4 }}>Acceso con este rol:</div>
            <div style={{ color: "var(--fg)" }}>{ROLE_NAV[form.role]?.map(p => ({ orders:"Pedidos", kitchen:"Cocina", delivery:"Reparto", customers:"Clientes", products:"Productos", riders:"Repartidores", users:"Usuarios" })[p]).join(" · ")}</div>
          </div>
        </div>
        <div className="dialog-footer">
          <button className="btn btn-outline" onClick={() => setEditOpen(false)}>Cancelar</button>
          <button className="btn btn-primary" onClick={save}>Guardar</button>
        </div>
      </Dialog>
    </div>
  );
}

// ─── ONBOARDING BANNER ────────────────────────────────────────────────────────
function OnboardingBanner({ store, onNavigate }) {
  const { products, categories, riders } = store;
  const [dismissed, setDismissed] = useState(false);

  const steps = [
    { done: categories.length > 0, label: "Crea una categoría", page: "products" },
    { done: products.length > SEED_PRODUCTS.length, label: "Añade tus productos", page: "products" },
    { done: riders.length > 0, label: "Añade un repartidor", page: "riders" },
  ];
  const allDone = steps.every(s => s.done);

  if (dismissed || allDone) return null;

  return (
    <div className="onboard-banner">
      <div style={{ fontSize: 28, lineHeight: 1 }}>🚀</div>
      <div style={{ flex: 1 }}>
        <div style={{ fontFamily: "Fraunces, serif", fontSize: "1.1rem", marginBottom: 10 }}>Configura tu POS en 3 pasos</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {steps.map((s, i) => (
            <button key={i} className={`onboard-step ${s.done ? "done" : ""}`} onClick={() => !s.done && onNavigate(s.page)}>
              {s.done ? "✓" : `${i + 1}.`} {s.label}
            </button>
          ))}
        </div>
      </div>
      <button className="btn btn-ghost btn-icon" style={{ alignSelf: "flex-start", opacity: 0.5 }} onClick={() => setDismissed(true)}>✕</button>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
const NAV_ALL = [
  { id: "orders",   label: "Pedidos",       icon: "clipboard" },
  { id: "kitchen",  label: "Cocina",         icon: "chef" },
  { id: "delivery", label: "Reparto",        icon: "bike" },
  { id: "customers",label: "Clientes",       icon: "users" },
  { id: "products", label: "Productos",      icon: "package" },
  { id: "riders",   label: "Repartidores",   icon: "usercog" },
  { id: "users",    label: "Usuarios",       icon: "shield" },
];

function Sidebar({ page, setPage, currentUser, onLogout }) {
  const allowedPages = ROLE_NAV[currentUser.role] || ROLE_NAV.cashier;
  const nav = NAV_ALL.filter(n => allowedPages.includes(n.id));
  const roleInfo = ROLES.find(r => r.id === currentUser.role);

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-icon">🚚</div>
        <div>
          <div className="logo-text">Delivery</div>
          <div className="logo-sub">POS</div>
        </div>
      </div>
      <nav className="sidebar-nav">
        {nav.map(item => (
          <button key={item.id} className={`nav-item ${page === item.id ? "active" : ""}`} onClick={() => setPage(item.id)}>
            <Icon name={item.icon} size={15} />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="user-email">{currentUser.name || currentUser.email}</div>
        <div style={{ padding: "2px 10px 6px", display: "flex" }}>
          <span className={`role-${currentUser.role}`} style={{ fontSize: 10 }}>{roleInfo?.label || currentUser.role}</span>
        </div>
        <button className="signout-btn" onClick={onLogout}><Icon name="logout" size={14} /> Salir</button>
      </div>
    </aside>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [page, setPage] = useState("orders");
  const [viewOrderId, setViewOrderId] = useState(null);
  const store = useStore();

  const handleSetPage = (p) => { setPage(p); setViewOrderId(null); };

  // Redirect to first allowed page after login
  const handleLogin = (user) => {
    setCurrentUser(user);
    const allowed = ROLE_NAV[user.role] || [];
    setPage(allowed[0] || "orders");
  };

  if (!currentUser) return (
    <>
      <style>{css}</style>
      <LoginPage onLogin={handleLogin} users={store.users} />
      <Toasts />
    </>
  );

  const allowedPages = ROLE_NAV[currentUser.role] || [];

  const renderPage = () => {
    if (viewOrderId) return <OrderDetailPage store={store} orderId={viewOrderId} onBack={() => setViewOrderId(null)} />;
    if (!allowedPages.includes(page)) return <div className="page"><div className="empty">No tienes acceso a esta sección.</div></div>;
    switch (page) {
      case "orders":    return (
        <div>
          <OnboardingBanner store={store} onNavigate={handleSetPage} />
          <OrdersPage store={store} onView={(id) => setViewOrderId(id)} />
        </div>
      );
      case "kitchen":   return <KitchenPage store={store} />;
      case "delivery":  return <DeliveryPage store={store} />;
      case "customers": return <CustomersPage store={store} />;
      case "products":  return <ProductsPage store={store} />;
      case "riders":    return <RidersPage store={store} />;
      case "users":     return <UsersPage store={store} currentUser={currentUser} />;
      default:          return null;
    }
  };

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <Sidebar page={viewOrderId ? "orders" : page} setPage={handleSetPage} currentUser={currentUser} onLogout={() => setCurrentUser(null)} />
        <main className="main">{renderPage()}</main>
      </div>
      <Toasts />
    </>
  );
}
