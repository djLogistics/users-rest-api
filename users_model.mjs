// Get the mongoose object
import mongoose from 'mongoose';
import 'dotenv/config';

let User = undefined;
let connection = undefined;
const USER_DB_NAME = 'user_db'
const USER_COLLECTION = "users";
const USER_CLASS = "user";

// Daniel Ryan
// ryandan@oregonstate.edu

/**
 * This function connects to the MongoDB server.
 */
async function connect(dropCollection){
    try{
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING,
                        {dbName: USER_DB_NAME});
        connection = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
        if (dropCollection){
            await connection.db.dropCollection(USER_COLLECTION);
        }
        User = createModel();
    } catch(err){
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`)
    }
}

function createModel(){ // schema for User 
    const userSchema = mongoose.Schema({
        name: {type: String, required: true},
        age: {type: Number, required: true},
        email: {type: String, required: true},
        phoneNumber: {type: Number, required: false}
    });
    return mongoose.model(USER_CLASS, userSchema)
}

async function createUser(name, age, email, phoneNumber) { // create a user
    const user = await new User({name: name, age: age, email: email, phoneNumber: phoneNumber})
    return user.save();
}

const findUsers = async (filter) => { // helper function find a user using a filter (properties)
    const query = User.find(filter);
    return query.exec();
}

const findUserById = async (id) => {
    const query = User.findById(id)
    return query.exec()
}

const updateUser = async (id, update) => { // helper function replace a user with new props
    const result = await User.updateOne(id, update)
    return result.matchedCount;
}

const deleteUsers = async (criteria) => {
    const result = await User.deleteMany(criteria);
    return result;
}

const deleteUserById = async (_id) => { // delete a user by ID
    const result = await User.deleteOne({_id: _id})
    return result;
}

export { connect, createModel, createUser, findUsers, updateUser, deleteUserById, deleteUsers, findUserById};
