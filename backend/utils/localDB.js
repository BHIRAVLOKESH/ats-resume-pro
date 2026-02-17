const Datastore = require('nedb-promises');
const path = require('path');

const users = Datastore.create({ filename: path.join(__dirname, '../data/users.db'), autoload: true });
const jobs = Datastore.create({ filename: path.join(__dirname, '../data/jobs.db'), autoload: true });
const applications = Datastore.create({ filename: path.join(__dirname, '../data/applications.db'), autoload: true });

// Helper to mimic Mongoose-like ID behavior (_id is already there in nedb)
// and implement common methods like find, findOne, create, findById, etc.

const getModel = (db) => ({
    find: (query = {}) => db.find(query),
    findOne: (query = {}) => db.findOne(query),
    findById: (id) => db.findOne({ _id: id }),
    create: (data) => db.insert({ ...data, createdAt: new Date(), updatedAt: new Date() }),
    findByIdAndUpdate: async (id, update, options = {}) => {
        const existing = await db.findOne({ _id: id });
        const updated = { ...existing, ...update.status ? { status: update.status } : update, updatedAt: new Date() };
        await db.update({ _id: id }, updated);
        return updated;
    },
    deleteById: (id) => db.remove({ _id: id }),
    // Simple populate mock for our specific needs
    findPopulated: async (query = {}, populates = []) => {
        const results = await db.find(query);
        for (let res of results) {
            if (populates.includes('userId')) {
                res.userId = await users.findOne({ _id: res.userId }, { password: 0 });
            }
            if (populates.includes('jobId')) {
                res.jobId = await jobs.findOne({ _id: res.jobId });
            }
        }
        return results;
    }
});

module.exports = {
    User: getModel(users),
    Job: getModel(jobs),
    Application: getModel(applications),
    usersDB: users // for specialized logic like matchPassword
};
