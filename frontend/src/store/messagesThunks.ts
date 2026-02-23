import {createAsyncThunk} from "@reduxjs/toolkit";
import type {Message, MessageMutation} from "../types";
import axiosApi from "../axiosApi.ts";


export const fetchMessages = createAsyncThunk<Message[], string | undefined>(
    'messages/fetchMessages',
    async (datetime) => {
        const url = datetime ? `/messages?datetime=${datetime}` : '/messages';
        const response = await axiosApi.get<Message[]>(url);
        return response.data;
    }
);

export const sendMessage = createAsyncThunk<void, MessageMutation>(
    'messages/sendMessage',
    async (messageMutation) => {
        await axiosApi.post('/messages', messageMutation);
    }
);