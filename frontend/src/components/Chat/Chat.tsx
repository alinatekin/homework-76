import dayjs from "dayjs";
import {useEffect, useRef, useState} from "react";
import {useDispatch, useSelector} from "react-redux";
import type {AppDispatch, RootState} from "../../app/store.ts";
import {Box, Button, Card, CardContent, CircularProgress, Container, TextField, Typography} from "@mui/material";
import isYesterday from 'dayjs/plugin/isYesterday';
import isToday from 'dayjs/plugin/isToday';
import {fetchMessages, sendMessage} from "../../store/messagesThunks.ts";

dayjs.extend(isYesterday);
dayjs.extend(isToday);

const Chat = () => {
    const dispatch = useDispatch<AppDispatch>();
    const { items: messages, sendLoading } = useSelector((state: RootState) => state.messages);

    const [author, setAuthor] = useState('');
    const [message, setMessage] = useState('');

    const lastDatetimeRef = useRef<string | undefined>(undefined);

    useEffect(() => {
        if (messages.length > 0) {
            lastDatetimeRef.current = messages[messages.length - 1].datetime;
        }
    }, [messages]);

    useEffect(() => {
        dispatch(fetchMessages());

        const interval = setInterval(() => {
            dispatch(fetchMessages(lastDatetimeRef.current));
        }, 3000);

        return () => clearInterval(interval);
    }, [dispatch]);

    const onSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!author.trim() || !message.trim()) return;

        await dispatch(sendMessage({ author, message }));
        dispatch(fetchMessages(lastDatetimeRef.current));
        setMessage('');
    };

    const formatDatetime = (datetime: string) => {
        const date = dayjs(datetime);
        const time = date.format('HH:mm');

        if (date.isToday()) {
            return `Today at ${time}`;
        }
        if (date.isYesterday()) {
            return `Yesterday at ${time}`;
        }
        if (date.year() === dayjs().year()) {
            return `${date.format('DD.MM')} at ${time}`;
        }
        return date.format('DD.MM.YYYY HH:mm');
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Typography variant="h4" mb={3} textAlign="center">
                Chat 💬
            </Typography>

            <Box
                sx={{
                    height: '60vh',
                    overflowY: 'auto',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 2,
                    mb: 3,
                    p: 2,
                    border: '1px solid #e0e0e0',
                    borderRadius: 2,
                    bgcolor: '#f5f5f5'
                }}
            >
                {messages.length === 0 ? (
                    <Typography textAlign="center" color="text.secondary" mt={5}>
                        No messages yet. Be first one!
                    </Typography>
                ) : (
                    messages.map((msg) => (
                        <Card key={msg.id} sx={{ width: 'fit-content', minWidth: '250px', maxWidth: '80%' }}>
                            <CardContent sx={{ pb: '16px !important' }}>
                                <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                                    <Typography variant="subtitle2" color="primary" fontWeight="bold">
                                        {msg.author}
                                    </Typography>
                                    <Typography variant="caption" color="text.secondary" ml={3}>
                                        {formatDatetime(msg.datetime)}
                                    </Typography>
                                </Box>
                                <Typography variant="body1" sx={{ wordBreak: 'break-word' }}>
                                    {msg.message}
                                </Typography>
                            </CardContent>
                        </Card>
                    ))
                )}
            </Box>

            <Box component="form" onSubmit={onSendMessage} sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <TextField
                    label="Author"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    required
                    sx={{ width: '200px' }}
                />
                <TextField
                    label="Message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    fullWidth
                />
                <Button
                    type="submit"
                    variant="contained"
                    disabled={sendLoading || !author.trim() || !message.trim()}
                    sx={{ height: '56px', minWidth: '120px' }}
                >
                    {sendLoading ? <CircularProgress size={24} color="inherit" /> : 'Send'}
                </Button>
            </Box>
        </Container>
    );
};

export default Chat;