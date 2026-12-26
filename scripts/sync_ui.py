"""从相邻的小晴 UI 库同步公开样张和下载文件。"""
import argparse
import json
import shutil
import runpy
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT.parent / "xiaoqing-ui"
DEST = ROOT / "docs/ui"


def public_files():
    files = {"index.html", "studio/preview.css", "studio/controls.css", "studio/bloom.js", "studio/preview.js",
             "studio/lakes.jpg", "studio/catalog.js", "studio/manifest.json"}
    companion = runpy.run_path(str(SOURCE / "tools/companion_files.py"))
    files.update(companion["public_files"]())
    library = json.loads((SOURCE / "studio/manifest.json").read_text())
    files.update(library.get("resources", []))
    for theme in library["themes"]:
        if theme.get("hidden"):
            continue
        files.update(theme["files"].values())
    files.add(library["icons"])
    manifest = json.loads((SOURCE / library["icons"]).read_text())
    for icon in manifest["icons"]:
        paths = [icon["href"]] if "href" in icon else icon["variants"].values()
        files.update(path.split("#")[0] for path in paths)
    return sorted(files)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="只核对文件")
    args = parser.parse_args()
    files = public_files()
    for name in files:
        src, dst = SOURCE / name, DEST / name
        if not src.resolve().is_relative_to(SOURCE) or not dst.resolve().is_relative_to(DEST):
            raise ValueError(name)
        if dst.exists() and src.read_bytes() == dst.read_bytes():
            continue
        if args.check:
            raise SystemExit(f"需要同步 {name}")
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(src, dst)
    print(f"已核对 {len(files)} 个小晴 UI 文件")


if __name__ == "__main__":
    main()
