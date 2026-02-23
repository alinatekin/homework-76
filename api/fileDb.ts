import {Message, MessageMutation} from "./types";
import { promises as fs } from 'fs';
import crypto from 'crypto';

const filename = './db.json';
let data: Message[] = [];

const fileDb = {
    async init() {
        try {
            const fileContents = await fs.readFile(filename);
            data = JSON.parse(fileContents.toString());
        } catch (e) {
            data = [];
        }
    },
    async getMessages() {
        return data;
    },
    async addMessage(item: MessageMutation) {
        const message: Message = {
            id: crypto.randomUUID(),
            author: item.author,
            message: item.message,
            datetime: new Date().toISOString(),
        };

        data.push(message);
        await this.save();
        return message;
    },
    async save() {
        return fs.writeFile(filename, JSON.stringify(data, null, 2));
    }
};

export default fileDb;