const mongoose = require('mongoose');

const DEFAULT_DEV_URI = 'mongodb://127.0.0.1:27017/ai_interview_simulator';

let memoryServerInstance = null;

function printMongoHint(uri) {
  const safe = String(uri).replace(/:[^:@/]+@/, ':****@');
  console.error(`
MongoDB is not reachable at: ${safe}

Start MongoDB on port 27017, for example:
  • No auth (simple): docker run -d -p 27017:27017 --name ai-interview-mongo mongo:7
  • Repo compose:     docker compose up -d mongodb
    Then in backend/.env set:
    MONGODB_URI=mongodb://admin:password@127.0.0.1:27017/ai_interview?authSource=admin

Or rely on dev auto-fallback: leave MONGODB_URI unset and install devDependencies
  (npm install in backend) — the API will start an in-memory DB if localhost is down.

See backend/.env.example for URI examples.
`);
}

async function tryInMemoryMongo() {
  let MongoMemoryServer;
  try {
    ({ MongoMemoryServer } = require('mongodb-memory-server'));
  } catch {
    throw new Error(
      'Could not load mongodb-memory-server. Run: npm install (including devDependencies) in backend/'
    );
  }
  memoryServerInstance = await MongoMemoryServer.create();
  const base = memoryServerInstance.getUri();
  const uri = base.endsWith('/') ? `${base}ai_interview_simulator` : `${base}/ai_interview_simulator`;
  return uri;
}

const connectDB = async () => {
  const isDev = process.env.NODE_ENV !== 'production';
  let uri = process.env.MONGODB_URI;
  const explicitUri = Boolean(uri);
  if (!uri && isDev) {
    uri = DEFAULT_DEV_URI;
    console.warn(
      'MONGODB_URI not set; using dev default:',
      uri,
      '(set MONGODB_URI in backend/.env to override)'
    );
  }
  if (!uri) {
    throw new Error(
      'MONGODB_URI is not set. Copy backend/.env.example to backend/.env and set MONGODB_URI.'
    );
  }

  mongoose.set('strictQuery', true);

  const connectOpts = { serverSelectionTimeoutMS: 8000 };

  try {
    await mongoose.connect(uri, connectOpts);
    return;
  } catch (err) {
    const msg = String(err.message || err);
    const refused =
      msg.includes('ECONNREFUSED') ||
      msg.includes('ServerSelectionError') ||
      msg.includes('ENOTFOUND');

    if (isDev && !explicitUri && refused) {
      console.warn(
        '\nCould not connect to MongoDB on localhost (is the server running?).\n' +
          'Starting an in-memory database for development — data will be lost when the process exits.\n'
      );
      try {
        if (mongoose.connection.readyState !== 0) {
          await mongoose.disconnect();
        }
        const memUri = await tryInMemoryMongo();
        await mongoose.connect(memUri, connectOpts);
        console.warn('Connected to in-memory MongoDB:', memUri.replace(/:[^@/]+@/, ''));
        return;
      } catch (fallbackErr) {
        console.error(fallbackErr.message || fallbackErr);
        printMongoHint(uri);
        throw fallbackErr;
      }
    }

    if (refused) printMongoHint(uri);
    throw err;
  }
};

process.on('SIGINT', async () => {
  if (memoryServerInstance) await memoryServerInstance.stop();
});
process.on('SIGTERM', async () => {
  if (memoryServerInstance) await memoryServerInstance.stop();
});

module.exports = { connectDB };
