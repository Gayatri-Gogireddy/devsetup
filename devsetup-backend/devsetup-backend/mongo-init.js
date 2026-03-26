// mongo-init.js  — runs once when the MongoDB container is first created
db = db.getSiblingDB('devsetup');

db.createCollection('users');
db.createCollection('projects');
db.createCollection('setupruns');

db.users.createIndex({ email: 1 }, { unique: true });
db.projects.createIndex({ userId: 1, createdAt: -1 });
db.projects.createIndex({ userId: 1, status: 1 });
db.setupruns.createIndex({ runId: 1 }, { unique: true });
db.setupruns.createIndex({ projectId: 1, createdAt: -1 });

print('DevSetup database initialised ✓');
