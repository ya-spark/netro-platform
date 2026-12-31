// The gateway opens its pages to its own computer only, which in a container is the container.
// This passes port 8752 on to them, so that Docker can publish them to the VPS's own 127.0.0.1.
import { connect, createServer } from 'node:net';

createServer((from) => {
  const to = connect(8751, '127.0.0.1');
  from.on('error', () => to.destroy());
  to.on('error', () => from.destroy());
  from.pipe(to).pipe(from);
})
  .listen(8752, '0.0.0.0')
  .unref();

await import('./dist/program/main.js');
