import { createApp } from './app.js';
import { defaultResumeStore } from './store/resumeStore.js';

const PORT = Number(process.env.PORT) || 4000;

async function start() {
  await defaultResumeStore.ensureInitialized();
  const app = createApp({ store: defaultResumeStore });
  const server = app.listen(PORT, () => {
    console.log(`Resume Builder API server listening on http://localhost:${PORT}`);
  });
  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Set PORT=<free-port> and restart.`);
    } else {
      console.error('Server error:', err);
    }
    process.exit(1);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
