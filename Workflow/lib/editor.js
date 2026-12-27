ObjC.import('Foundation');

const env = $.NSProcessInfo.processInfo.environment;
const isZed = ObjC.unwrap(env.objectForKey('alfred_workflow_bundleid')) === 'Cyjb.Alfred.Zed';
const name = isZed ? 'Zed' : 'Visual Studio Code';
const cli = isZed
  ? ObjC.unwrap(env.objectForKey('ZED_CLI'))
  : ObjC.unwrap(env.objectForKey('VSC_PATH')) + '/Contents/Resources/app/bin/code';
const available = cli && $.NSFileManager.defaultManager.isExecutableFileAtPath(cli);

function open(path) {
  if (!available) {
    throw new Error(`找不到 ${name} 命令，请检查 ${isZed ? 'ZED_CLI' : 'VSC_PATH'} 配置`);
  }

  // 路径作为单独的参数传给编辑器，保留空格、引号等字符。
  const task = $.NSTask.alloc.init;
  task.launchPath = cli;
  const folder = path.endsWith('/');
  if (isZed) {
    task.arguments = [folder ? '--new' : '--add', path];
  } else {
    task.arguments = folder ? [path] : ['-r', path];
  }
  task.launch;
  task.waitUntilExit;
  if (task.terminationStatus !== 0) {
    throw new Error(`${name} 打开失败，退出码 ${task.terminationStatus}`);
  }
}

module.exports = { name, isZed, available, open };
