import os
import subprocess
import xml.etree.ElementTree as ET
from datetime import datetime

BASE_DOMAIN = "https://www.kidsfunlearnhub.com"
LOCAL_SITE_FOLDER = "./"

EXCLUDED_DIRS = {
    ".git",
    ".github",
    "push-sender",
    "images",
    "scripts",
    "data",
    "node_modules",
    "__pycache__",
}
EXCLUDED_FILES = {"privacy_with_ads.html"}

CORE_HIGH_PRIORITY = {
    "",
    "hub",
    "activityhub",
    "parent",
    "worksheets",
    "worksheetsfree",
    "guides",
}
LEGAL_PAGES = {
    "aboutus",
    "contactus",
    "privacy",
    "termsandconditions",
    "refundpolicy",
    "disclaimer",
}
MICRO_GAME_PREFIXES = ("find", "puzzle", "shadow", "tap", "color")


def get_lastmod(full_path):
    """Uses the latest git commit date for accurate lastmod; falls back to file mtime."""
    try:
        date_str = subprocess.check_output(
            ["git", "log", "-1", "--format=%cs", "--", full_path],
            stderr=subprocess.DEVNULL,
            text=True,
        ).strip()
        if date_str:
            return date_str
    except Exception:
        pass
    return datetime.fromtimestamp(os.stat(full_path).st_mtime).strftime("%Y-%m-%d")


def get_priority(url_path):
    if url_path == "":
        return "1.00"
    if url_path in CORE_HIGH_PRIORITY or url_path.startswith("guides/"):
        return "0.90"
    if url_path in LEGAL_PAGES:
        return "0.60"
    if url_path.startswith(MICRO_GAME_PREFIXES):
        return "0.40"
    return "0.70"


def generate_sitemap(base_url, directory):
    urlset = ET.Element("urlset")
    urlset.set("xmlns", "http://www.sitemaps.org/schemas/sitemap/0.9")

    base_url = base_url.rstrip("/")
    entries = []

    for root, dirs, files in os.walk(directory):
        dirs[:] = sorted(
            d for d in dirs if d not in EXCLUDED_DIRS and not d.startswith(".")
        )

        for file in sorted(files):
            if (
                not file.endswith(".html")
                or file in EXCLUDED_FILES
                or file.startswith("draft_")
            ):
                continue

            full_path = os.path.join(root, file)
            filepath = os.path.relpath(full_path, directory)
            url_path = filepath.replace("\\", "/")

            if url_path == "index.html":
                url_path = ""
            elif url_path.endswith("/index.html"):
                url_path = url_path[:-11].rstrip("/")
            else:
                url_path = url_path[:-5]

            full_url = f"{base_url}/{url_path}".rstrip("/")
            entries.append((full_url, get_lastmod(full_path), get_priority(url_path)))

    for full_url, lastmod_str, priority_str in sorted(entries, key=lambda x: x[0]):
        url_element = ET.SubElement(urlset, "url")
        ET.SubElement(url_element, "loc").text = full_url
        ET.SubElement(url_element, "lastmod").text = lastmod_str
        ET.SubElement(url_element, "priority").text = priority_str

    tree = ET.ElementTree(urlset)
    ET.indent(tree, space="  ", level=0)

    output_filename = "sitemap.xml"
    tree.write(output_filename, encoding="utf-8", xml_declaration=True)
    print(f"Successfully generated {output_filename} with {len(entries)} URLs.")


if __name__ == "__main__":
    generate_sitemap(BASE_DOMAIN, LOCAL_SITE_FOLDER)
