# ZAP baseline hook: scan and report on the target application only.
# Requests to other sites (login, analytics, gov.bc.ca pages) still load, but
# ZAP doesn't record or scan them, so they never appear in reports or alerts.
import re


def zap_started(zap, target):
    site = re.match(r"^https?://[^/]+", target).group(0)
    zap.core.exclude_from_proxy(regex=r"^(?!" + re.escape(site) + r"(/|$)).*")
