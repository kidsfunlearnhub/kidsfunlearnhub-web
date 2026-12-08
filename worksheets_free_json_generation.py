import csv
import json
import os
from datetime import datetime, timedelta, timezone

CSV_FILE = "worksheets_free_catalog.csv"
JSON_FILE = "worksheets_free_data.json"
NEWLY_PUBLISHED_FILE = "newly_published.json"

# Supported date formats (Excel Indian formats included)
DATE_FORMATS = (
    "%Y-%m-%d",   # 2026-12-01 (Recommended)
    "%d-%m-%Y",   # 01-12-2026
    "%d/%m/%Y",   # 01/12/2026
    "%Y/%m/%d",   # 2026/12/01
    "%d-%b-%Y",   # 01-Dec-2026
    "%d-%b-%y",   # 01-Dec-26
)


def load_csv_rows(filepath):
    for enc in ("utf-8-sig", "cp1252"):
        try:
            with open(filepath, mode="r", encoding=enc, newline="") as file:
                return list(csv.DictReader(file))
        except UnicodeDecodeError:
            continue
    raise ValueError("CSV file ki encoding read nahi ho payi. Please save as CSV UTF-8.")


def parse_publish_date(date_str):
    cleaned = (date_str or "").strip()
    if not cleaned:
        return None  # Blank publish_date means immediately live
    for fmt in DATE_FORMATS:
        try:
            return datetime.strptime(cleaned, fmt).date()
        except ValueError:
            continue
    raise ValueError(
        f"Invalid publish_date format '{cleaned}'. Please use YYYY-MM-DD (e.g., 2026-12-01)."
    )


def load_existing_file_ids(filepath):
    if not os.path.exists(filepath):
        return set()
    try:
        with open(filepath, "r", encoding="utf-8") as f:
            existing_data = json.load(f)
        return {item.get("file_id") for item in existing_data if item.get("file_id")}
    except (json.JSONDecodeError, OSError):
        return set()


def set_github_output(name, value):
    github_output = os.environ.get("GITHUB_OUTPUT")
    if github_output:
        with open(github_output, "a", encoding="utf-8") as gh_out:
            gh_out.write(f"{name}={value}\n")


def main():
    if not os.path.exists(CSV_FILE):
        raise FileNotFoundError(f"Error: '{CSV_FILE}' file not found in repo root!")

    # Current date in Indian Standard Time (IST = UTC+5:30)
    ist = timezone(timedelta(hours=5, minutes=30))
    today_ist = datetime.now(ist).date()
    print(f"Today (IST): {today_ist.isoformat()}")

    # Already live worksheets ke file_ids note karein (duplicate notifications rokne ke liye)
    existing_ids = load_existing_file_ids(JSON_FILE)

    rows = load_csv_rows(CSV_FILE)
    eligible_rows = []
    skipped_future = 0

    for row_index, row in enumerate(rows):
        if not row.get("file_id") or not row["file_id"].strip():
            continue

        pub_date = parse_publish_date(row.get("publish_date", ""))

        # Skip future-dated worksheets
        if pub_date and pub_date > today_ist:
            skipped_future += 1
            continue

        sort_date = pub_date if pub_date else datetime(1970, 1, 1).date()
        eligible_rows.append((sort_date, row_index, row))

    # Newest published worksheet appears at the top
    eligible_rows.sort(key=lambda item: (item[0], item[1]), reverse=True)

    data_list = []
    for i, (_, _, row) in enumerate(eligible_rows, start=1):
        raw_categories = row.get("categories", "")
        categories = [cat.strip() for cat in raw_categories.split(",") if cat.strip()]

        raw_images = row.get("images", "")
        images = [img.strip() for img in raw_images.split(",") if img.strip()]

        card_data = {
            "id": i,
            "file_id": row.get("file_id", "").strip(),
            "title": row.get("title", "").strip(),
            "subtitle": row.get("subtitle", "").strip(),
            "description": row.get("description", "").strip(),
            "badge": row.get("badge", "").strip(),
            "price": row.get("price", "").strip(),
            "categories": categories,
            "buy_link": row.get("buy_link", "").strip(),
            "productId": row.get("productId", "").strip(),
            "supabase_path_color": row.get("supabase_path_color", "").strip(),
            "supabase_path_bw": row.get("supabase_path_bw", "").strip(),
            "images": images,
        }
        data_list.append(card_data)

    with open(JSON_FILE, "w", encoding="utf-8") as f:
        json.dump(data_list, f, indent=4, ensure_ascii=False)

    # Identify newly published worksheets for push notifications
    newly_published = [
        {"file_id": item["file_id"], "title": item["title"], "subtitle": item["subtitle"]}
        for item in data_list
        if item["file_id"] not in existing_ids
    ]

    with open(NEWLY_PUBLISHED_FILE, "w", encoding="utf-8") as f:
        json.dump(newly_published, f, indent=2, ensure_ascii=False)

    has_new = "true" if len(newly_published) > 0 else "false"
    set_github_output("has_new", has_new)

    print(
        f"Success: {len(data_list)} live worksheets "
        f"({len(newly_published)} newly published today, {skipped_future} scheduled for future)."
    )


if __name__ == "__main__":
    main()