const chokidar = require('chokidar');
const io = require('socket.io-client');
const socket = io.connect('https://backend.api.workintech.com.tr');

const fileWatcher = chokidar.watch('.');

fileWatcher.on('change', (path) => {
  if (path === 'resultz.json') {
    socket.emit('projectUpdate', {"sId":306799,"title":"S10_D4_O1"});
  }
});