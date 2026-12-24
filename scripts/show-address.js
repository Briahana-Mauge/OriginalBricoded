// Loaded by `npm start`. Create React App hides the Local / On Your Network
// addresses when there are warnings, so this prints them above the warnings.
const os = require('os');

const log = console.log;
console.log = (...args) => {
    if (String(args[0]).includes('Compiled with warnings')) {
        const port = process.env.PORT || 3000;
        const lan = Object.values(os.networkInterfaces())
            .flat()
            .find(net => net.family === 'IPv4' && !net.internal);
        log('');
        log(`  Local:            http://localhost:${port}`);
        if (lan) log(`  On Your Network:  http://${lan.address}:${port}`);
        log('');
    }
    log(...args);
};
