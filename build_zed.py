"""从现有 Alfred 工作流生成可独立安装的 Zed 版本。"""

import plistlib
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile

WORKFLOW = Path(__file__).resolve().parent / "Workflow"


def zed_info():
    info = plistlib.loads((WORKFLOW / "info.plist").read_bytes())
    info["bundleid"] = "Cyjb.Alfred.Zed"
    info["variables"].pop("VSC_PATH")
    info["variables"]["ZED_CLI"] = "/usr/local/bin/zed"

    for key in ("name", "description", "readme"):
        info[key] = info[key].replace("Visual Studio Code", "Zed")
    for obj in info["objects"]:
        config = obj["config"]
        if obj["type"] == "alfred.workflow.input.scriptfilter":
            config["keyword"] = "zed"
        for key in ("name", "title", "subtext"):
            if key in config:
                config[key] = config[key].replace("Visual Studio Code", "Zed")
    return plistlib.dumps(info, sort_keys=False)


if __name__ == "__main__":
    with ZipFile("zed.alfredworkflow", "w", compression=ZIP_DEFLATED) as package:
        package.writestr("info.plist", zed_info())
        package.write(WORKFLOW.parent / "LICENSE", "LICENSE")
        # 只收集工作流脚本，不带入本地历史记录或 VS Code 的图标。
        for script in sorted(WORKFLOW.glob("*.js")) + sorted((WORKFLOW / "lib").glob("*.js")):
            package.write(script, script.relative_to(WORKFLOW))
