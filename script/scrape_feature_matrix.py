import requests
from bs4 import BeautifulSoup
import json

FEATURE_MATRIX_URL = "https://www.postgresql.org/about/featurematrix/"

def fetch_page(url):
    resp = requests.get(url)
    resp.raise_for_status()
    return resp.text

def parse_tables(html):
    soup = BeautifulSoup(html, "html.parser")
    tables = soup.find_all("table")
    matrix_data = []

    for table in tables:
        # 分组名
        title = table.find_previous(["h2", "h3"])
        group_name = title.text.strip() if title else "Unknown"

        # 版本列表头
        headers = []
        thead = table.find("thead")
        if thead:
            ths = thead.find_all("th")
            for th in ths[1:]:  # 第一列是 Feature
                headers.append(th.text.strip())

        # 表格行
        rows_data = []
        for tr in table.find("tbody").find_all("tr"):
            cells = tr.find_all(["td", "th"])
            if not cells:
                continue

            feature_name = cells[0].text.strip()
            versions = {}

            for idx, cell in enumerate(cells[1:]):
                # 根据 class 判断
                if "fm_yes" in cell.get("class", []):
                    supported = True
                elif "fm_no" in cell.get("class", []):
                    supported = False
                else:
                    # 万一出现空格或者其它标记，默认 False
                    supported = False

                versions[headers[idx]] = supported

            rows_data.append({
                "name": feature_name,
                "versions": versions
            })

        matrix_data.append({
            "group": group_name,
            "features": rows_data
        })

    return matrix_data

def write_json(data, filename="featureMatrix.json"):
    with open(filename, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)

def main():
    print("Fetching Feature Matrix...")
    html = fetch_page(FEATURE_MATRIX_URL)
    print("Parsing tables...")
    matrix_data = parse_tables(html)
    print(f"Found {len(matrix_data)} groups.")
    write_json(matrix_data)
    print("Wrote to featureMatrix.json.")

if __name__ == "__main__":
    main()
