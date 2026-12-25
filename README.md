# HAQUE ROUTER OS — Final Cloud Dashboard

Premium dark, responsive dashboard for the TP-Link Archer C54. Deployable as a Render Static Site.

## Deploy
- Repository: https://github.com/mdg938303-boop/haque-router-os
- Render service: haqueos
- Runtime: Static Site
- Build command: leave empty
- Publish directory: .
- The included render.yaml describes this static-site deployment.

## Router details supplied by the owner
- Model: TP-Link Archer C54
- Admin URL: http://192.168.0.1/
- Firmware shown: 1.12.20 Build 230608 Rel.64891n(5553)
- WAN connection: PPPoE
- Router admin page showed two connected clients during the user's test.

## Important: live-control limitation
This repository currently provides the cloud dashboard and a safe link to the router's local admin page. It does not yet control the router or read live client data.

A Render-hosted cloud server cannot directly reach a private LAN address such as 192.168.0.1. A page served over HTTPS also cannot freely read an HTTP router admin interface because browser mixed-content, same-origin, CORS and router-authentication protections apply.

Real cloud dashboard control requires a trusted always-on connector inside the home LAN with a secure outbound cloud connection, or a vendor-supported cloud API. With no always-on LAN connector and no compatible vendor API, live control from Render alone is not technically available.

## Safety
- No firmware update or flashing.
- No router settings are changed by this dashboard.
- Never put the router admin password in this repository or in Render environment variables.
- Keep router administration on the local network.
