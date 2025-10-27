const os = require('os');
const fs = require('fs');

const arch = os.arch();
console.log(`CPU Architecture: ${arch}`);

const freeMemory = os.freemem();
console.log(`Free Memory: ${freeMemory} bytes`);

const uptime = os.uptime();
console.log(`System Uptime: ${uptime} seconds`);

const loadAverage = os.loadavg();
console.log(`Load Average: ${loadAverage.join(', ')}`);

const logStream = fs.createWriteStream('system_log.txt', { flags: 'a' });

function logSystemInfo() {
    try {
        const freeMemory = os.freemem();
        const uptime = os.uptime();
        const info = `Free Memory: ${freeMemory} bytes | Uptime: ${uptime} seconds\n`;
        const buffer = Buffer.from(info, 'utf8');
        process.stdout.write(buffer);
        logStream.write(buffer);
    } catch (err) {
        console.error('Error', err.message);
    }
}

const interval = setInterval(logSystemInfo, 2000);

process.on('SIGINT', () => {
    console.log('\nGracefully shutting down...');
    clearInterval(interval);
    logStream.end('Program exited cleanly.\n', () => {
        process.exit();
    });
});