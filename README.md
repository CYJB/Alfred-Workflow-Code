# Alfred-Workflow-Code

使用 Visual Studio Code 打开当前文件(夹)。

[⤓ 下载 Workflow](https://github.com/CYJB/Alfred-Workflow-Code/releases/latest/download/code.alfredworkflow)

## 使用方法

在访达中选择了某个文件或文件夹后，使用 `code` 命令将其在 Visual Studio Code 中打开。

文件会在当前 Visual Studio Code 实例中打开，文件夹会在新的实例中打开。

![Alfred workflow code](images/code.png)

还支持保留之前打开的文件/文件夹历史记录（存储在 `alfred_workflow_data` 目录下），只要在命令后带上参数，就会根据参数筛选历史记录。历史记录默认保留 100 个，也可以根据需要自行配置。

![code history](images/history.png)

此时按住 `options` 键可以移除历史记录。

![code remove history](images/remove_history.png)

## 配置

可以在 Workflow 的 "Configure workflow and variables" 中修改 Workflow 的配置，包括：

- `HISTORY_COUNT`：本地保留的历史记录个数，设置为 0 则不使用历史记录功能。
- `VSC_PATH`：Visual Studio Code 的安装路径。

![Configure workflow and variables](images/variables.png)

## 使用 Zed 打开

Zed 版本与 VS Code 版本可以同时安装，命令和历史记录相互独立。

1. 在 Zed 的命令面板中运行 [`cli: install cli binary`](https://zed.dev/docs/reference/cli) 安装命令行工具。
2. 在仓库根目录运行 `python3 build_zed.py`，双击生成的 `zed.alfredworkflow` 导入 Alfred。
3. 在访达中选中文件或文件夹，输入 `zed` 并回车。文件会添加到现有工作区，文件夹会在新窗口中打开。

输入 `zed` 加空格和关键词可搜索历史记录，按住 Option 回车可移除记录。若使用自定义安装路径，请将工作流变量 `ZED_CLI` 从默认的 `/usr/local/bin/zed` 改为可执行文件的完整路径。
