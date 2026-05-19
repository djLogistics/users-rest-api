import 'dotenv/config';
import express from 'express';
import asyncHandler from 'express-async-handler';
import * as users from './users_model.mjs';

// Daniel Ryan
// ryandan@oregonstate.edu

const app = express();
app.use(express.json())

const PORT = process.env.PORT;

app.listen(PORT, async () => {
    await users.connect(false)
    console.log(`Server listening on port ${PORT}...`);
});

app.post('/users', async (req, res) => {
    const result = await users.createUser(req.body.name, 
        req.body.age, req.body.email, req.body.phoneNumber)
    res.status(201).json(result);
});

app.get('/users', async (req,res) => {

    const filter = {};
    const name = req.query.name;
    const age = req.query.age;
    const email = req.query.email;
    const phoneNumber = req.query.phoneNumber;

    if (name) {
        filter.name = name;
    }
    if (age) {
        filter.age = age;
    }
    if (email) {
        filter.email = email;
    }
    if (phoneNumber) {
        filter.phoneNumber = phoneNumber;
    }

    const result = await users.findUsers(filter)
    res.status(200).json(result)
})

app.get('/users/:id', async (req, res) => {
    const user = await users.findUserById(req.params.id)
    
    if (user) {
        res.status(200).json(user)
    }
    else {
        res.status(404).json({'Error': 'Not found'})
    }

});

app.put('/users/:id', async (req, res) => {
    
    const update = {}
    const id = {_id: req.params.id};
    const name = req.body.name;
    const age = req.body.age;
    const email = req.body.email;
    const phoneNumber = req.body.phoneNumber;

    if (name) {
        update.name = name;
    }
    if (age) {
        update.age = age;
    }
    if (email) {
        update.email = email;
    }
    if (phoneNumber) {
        update.phoneNumber = phoneNumber;
    }

    const result = await users.updateUser(id, update)

    if (result === 1) {
        res.status(200).json(await users.findUserById(req.params.id));
    }
    else {
        res.status(404).json({'Error': 'Not found'})
    }

}); 


app.delete('/users', async (req,res) => {
    
    const criteria = {}
    const name = req.query.name;
    const age = req.query.age;
    const email = req.query.email;
    const phoneNumber = req.query.phoneNumber;

    if (name) {
        criteria.name = name;
    }
    if (age) {
        criteria.age = age;
    }
    if (email) {
        criteria.email = email;;
    }
    if (phoneNumber) {
        criteria.phoneNumber = phoneNumber;
    }
    
    const result = await users.deleteUsers(criteria)
    res.status(200).json({'deletedCount': result.deletedCount})
});

app.delete('/users/:id', async (req,res) => {
    const id = req.params.id;
    const result = await users.deleteUserById(id)
    
    if (result.deletedCount === 1) {
        res.status(204).send();
    }
    else {
        res.status(404).json({'Error': 'Not found'})
    }
})
