#! /usr/bin/osascript -l JavaScript

const app = Application.currentApplication();
app.includeStandardAdditions = true;

// 引入 require 方法。
let require;
{
  const requirePath = './lib/require.js';
  const handle = app.openForAccess(requirePath);
  const content = app.read(handle);
  app.closeAccess(requirePath);
  require = eval(content)(app);
}

const editor = require('./lib/editor');
const { Cache } = require('./lib/cache');

function run(argv) {
  const path = argv[0];
  if (!path) {
    return;
  }

  editor.open(path);

  ObjC.import("stdlib");
  const historyCount = Number.parseInt($.getenv("HISTORY_COUNT"));
  if (historyCount > 0) {
    // 在打开文件时记录历史记录。
    const historyPath = $.getenv("alfred_workflow_data") + '/history.json';
    const history = new Cache(historyPath);
    history.add(path, {});
    history.save(historyCount);
  }
}
