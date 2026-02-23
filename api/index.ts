import express from 'express';
import cors from 'cors';
import fileDb from './fileDb';
import { MessageMutation } from './types';

const app = express();
const port = 8000;

app.use(express.json());
app.use(cors());

const run = async () => {
    await fileDb.init();

    app.get('/messages', async (req, res) => {
        const queryDate = req.query.datetime as string;
        const messages = await fileDb.getMessages();

        if (queryDate) {
            const date = new Date(queryDate);

            if (isNaN(date.getDate())) {
                res.status(400).send({ error: 'Datetime is invalid' });
                return;
            }

            const newMessages = messages.filter(m => {
                return new Date(m.datetime) > date;
            });
            res.send(newMessages);
            return;
        }

        const last30Messages = messages.slice(-30);
        res.send(last30Messages);
    });

    app.post('/messages', async (req, res) => {
        const { author, message } = req.body;

        if (!author || !message || author.trim() === '' || message.trim() === '') {
            res.status(400).send({ error: "Author and message must be present in the request" });
            return;
        }

        const messageMutation: MessageMutation = {
            author,
            message,
        };

        const savedMessage = await fileDb.addMessage(messageMutation);
        res.send(savedMessage);
    });

    app.listen(port, () => {
        console.log(`Server started on ${port} port!`);
    });
};

run().catch(console.error);