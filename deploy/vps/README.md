# FMS production on ParsVDS

The public website is built as a standalone Linux Next.js application. GitHub Actions verifies pull requests and publishes builds on `main` to the `fms-vps-deploy` prerelease. The VPS pulls the verified release over HTTPS every two minutes. This transport also works when SSH from hosted GitHub runners is unavailable. The Cloudflare Worker retains the transactional contact-email delivery and deduplication database. The VPS forwards the original form and client address over an authenticated HTTPS request to `contact-api.futuremservices.ir`.

## Server layout

- Ubuntu 24.04, Node.js 22, Nginx, UFW and Certbot.
- `fms.service` runs the app as the unprivileged `fms` user on `127.0.0.1:3000`.
- `fms-pull.timer` invokes `fms-pull.service` as the dedicated `fms-deploy` user to download the GitHub manifest and package. Its only sudo permissions are restarting and stopping `fms.service`. The package checksum is verified before extraction.
- `/srv/fms/releases` stores recent standalone releases. `/srv/fms/state/current` identifies the active release. `deploy.sh` tests a candidate on port 3101 before activating it, checks the production listener and rolls back if necessary.
- Nginx uses a trusted Let's Encrypt certificate for the apex and `www`. Its contact relay requires `/etc/nginx/snippets/fms-contact-relay-secret.conf`, readable by root only, with the same token configured in the Cloudflare Worker secret `FMS_VPS_CONTACT_TOKEN`.

GitHub publishes the public code's standalone artifact and a manifest containing its commit and SHA-256 digest. The VPS needs no GitHub credentials. If the origin is reachable from GitHub runners, `FMS_VPS_VERIFY_ORIGIN=true` and `FMS_VPS_HOST` enable a live revision check. Keep the relay token out of Git.

## Operations

- GitHub Actions can be rerun or dispatched for `main` to publish the current revision. The VPS checks automatically, or run `systemctl start fms-pull.service` to check immediately.
- `systemctl status fms nginx` and `journalctl -u fms -n 100 --no-pager` show the VPS service state.
- `journalctl -u fms-pull -n 100 --no-pager` shows the deployment receipts.
- `cat /srv/fms/state/current/REVISION` identifies the live commit on the origin.
- A deployment will retain recent releases and restore the previous release automatically if the new production listener fails its health checks.
