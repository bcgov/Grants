# ZAP baseline hook: write the reports for the target site only.
# ZAP still records other sites the browser touches (login, analytics,
# gov.bc.ca pages), but they are left out of the reports.
import os


def zap_pre_shutdown(zap):
    site = os.environ["SITE"]
    for template, filename in (("traditional-html", "report_html.html"),
                               ("traditional-json", "report_json.json"),
                               ("traditional-md", "report_md.md")):
        zap.reports.generate(title=f"ZAP Baseline Scan - {site}", template=template,
                             sites=site, reportdir="/zap/wrk", reportfilename=filename)
