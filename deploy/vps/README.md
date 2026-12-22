# FMS production on ParsVDS

The public website is built as a standalone Linux Next.js application. GitHub Actions verifies pull requests and builds and deploys revisions on `main`. The Cloudflare Worker retains the transactional contact-email delivery and deduplication database. The VPS forwards the original form and client address over an authenticated HTTPS request to `contact-api.futuremservices.ir`.

## Server layout

- Ubuntu 24.04, Node.js 22, Nginx, UFW and Certbot.
- `fms.service` runs the app as the unprivileged `fms` user on `127.0.0.1:3000`.
- `fms-deploy` can upload a release through SSH using a dedicated forced-command key. Its only sudo permissions are restarting and stopping `fms.service`.
- `/srv/fms/releases` stores recent standalone releases. `/srv/fms/state/current` identifies the active release. `deploy.sh` tests a candidate on port 3101 before activating it, checks the production listener and rolls back if necessary.
- Nginx uses a trusted Let's Encrypt certificate for the apex and `www`. Its contact relay requires `/etc/nginx/snippets/fms-contact-relay-secret.conf`, readable by root only, with the same token configured in the Cloudflare Worker secret `FMS_VPS_CONTACT_TOKEN`.

GitHub repository variables `FMS_VPS_HOST` and `FMS_VPS_PORT` configure the destination. Secrets `FMS_VPS_SSH_PRIVATE_KEY` and `FMS_VPS_KNOWN_HOSTS` hold the dedicated deployment key and the pinned SSH host key. Keep the private key and relay token out of Git.

## Operations

- GitHub Actions can be rerun or dispatched for `main` to deploy the current revision.
- `systemctl status fms nginx` and `journalctl -u fms -n 100 --no-pager` show the VPS service state.
- `cat /srv/fms/state/current/REVISION` identifies the live commit on the origin.
- A deployment will retain recent releases and restore the previous release automatically if the new production listener fails its health checks.
