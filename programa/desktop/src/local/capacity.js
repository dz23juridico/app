const fs = require("fs");
const os = require("os");
const path = require("path");

function measureDirectoryBytes(target) {
  const stat = fs.lstatSync(target, { throwIfNoEntry: false });
  if (!stat) return 0;
  if (!stat.isDirectory()) return stat.size;
  let total = 0;
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    total += measureDirectoryBytes(path.join(target, entry.name));
  }
  return total;
}

function diskSnapshot(target) {
  if (typeof fs.statfsSync !== "function") {
    return { supported: false, path: target };
  }
  let volumePath = target;
  while (!fs.existsSync(volumePath)) {
    const parent = path.dirname(volumePath);
    if (parent === volumePath) return { supported: false, path: target };
    volumePath = parent;
  }
  const stat = fs.statfsSync(volumePath);
  return {
    supported: true,
    path: target,
    volumePath,
    totalBytes: stat.blocks * stat.bsize,
    freeBytes: stat.bfree * stat.bsize,
    availableBytes: stat.bavail * stat.bsize,
  };
}

function readSystemSnapshot({ appDir = process.cwd(), dataDir = appDir, workerCount = null } = {}) {
  const cpu = os.cpus();
  return {
    schemaVersion: 1,
    measuredAt: new Date().toISOString(),
    platform: process.platform,
    release: os.release(),
    architecture: process.arch,
    cpuCount: cpu.length,
    cpuModel: cpu[0]?.model || null,
    nodeVersion: process.version,
    workerCount: Number.isInteger(workerCount) && workerCount > 0 ? workerCount : null,
    totalMemoryBytes: os.totalmem(),
    freeMemoryBytes: os.freemem(),
    appDir,
    appBytes: measureDirectoryBytes(appDir),
    dataDir,
    dataDirExists: fs.existsSync(dataDir),
    disk: diskSnapshot(dataDir),
  };
}

module.exports = { diskSnapshot, measureDirectoryBytes, readSystemSnapshot };
