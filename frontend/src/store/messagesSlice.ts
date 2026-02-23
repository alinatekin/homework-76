import type {Message} from "../types";
import {createSlice} from "@reduxjs/toolkit";
import {fetchMessages, sendMessage} from "./messagesThunks.ts";

interface MessagesState {
    items: Message[];
    fetchLoading: boolean;
    sendLoading: boolean;
}

const initialState: MessagesState = {
    items: [],
    fetchLoading: false,
    sendLoading: false,
};

export const messagesSlice = createSlice({
    name: 'messages',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchMessages.pending, (state) => {
            state.fetchLoading = true;
        });
        builder.addCase(fetchMessages.fulfilled, (state, { payload, meta }) => {
            state.fetchLoading = false;
            if (meta.arg) {
                state.items = [...state.items, ...payload];
            } else {
                state.items = payload;
            }
        });
        builder.addCase(fetchMessages.rejected, (state) => {
            state.fetchLoading = false;
        });

        builder.addCase(sendMessage.pending, (state) => {
            state.sendLoading = true;
        });
        builder.addCase(sendMessage.fulfilled, (state) => {
            state.sendLoading = false;
        });
        builder.addCase(sendMessage.rejected, (state) => {
            state.sendLoading = false;
        });
    }
});

export const messagesReducer = messagesSlice.reducer;