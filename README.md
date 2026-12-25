# HAQUE ROUTER OS

Premium dark, responsive router-management dashboard prototype for TP-Link Archer C54.

## Current status

This repository currently contains the frontend preview. It does **not** yet control the router. The Archer C54 local-management integration must be validated against the exact hardware revision and firmware before any controls are enabled.

## Router compatibility target

- Model: TP-Link Archer C54
- Firmware reported by owner: `1.12.20 Build 230608`
- Router admin address: `http://192.168.0.1`
- Hardware revision needs confirmation: device label and admin UI have shown different revision values.

## Deployment target

Render web service, connected to this GitHub repository. Render's usual default hostname format is `https://<service-name>.onrender.com` (subject to availability).

## Important technical limitation

A Render-hosted HTTPS page cannot directly reach a private LAN address from the Render server. Browser-to-router requests may also be blocked by HTTPS mixed-content, CORS, and router authentication/CSRF protections. Do not expose the router admin interface to the public internet, enable remote management, or add port forwarding to work around this.

## Safety

No firmware flashing, firmware replacement, or router filesystem modification is part of this project. Until a compatible local integration is proven, the dashboard is a visual prototype only and must not claim that settings have been applied.
