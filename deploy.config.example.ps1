# Copy this to deploy.config.ps1 and fill in your IONOS credentials.
# deploy.config.ps1 is git-ignored so your password stays local.

# IONOS SFTP host. Find this in the IONOS Customer Panel:
#   Hosting -> SFTP/Webspace Access -> "Server" field.
#   Looks like: access-5021234567.webspace-host.com
$IONOS_HOST = 'access-XXXXXXXXX.webspace-host.com'

# Your SFTP username (starts with 'u' followed by digits).
$IONOS_USER = 'uXXXXXXXX'

# Your SFTP password. (You set this in IONOS panel -> SFTP access -> "Set Password".)
$IONOS_PASS = 'your-password-here'

# Public website URL used only for the success message.
$SITE_URL = 'https://example.com'

# Remote path to the web root of your website.
# For a primary domain, often '/' or '/clickandbuilds/...'.
# To check: connect once with FileZilla and copy the path from the address bar.
$IONOS_REMOTE_PATH = '/'

# (Optional) SFTP host key fingerprint for security.
# Leave blank on first run; WinSCP will prompt and you can paste it here next time.
# Looks like: 'ssh-rsa 2048 xx:xx:xx:...'
$IONOS_HOSTKEY = ''
