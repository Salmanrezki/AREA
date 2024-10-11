import DJS, { Intents } from 'discord.js';
import WOK from 'wokcommands';
import path from 'path';
import 'dotenv/config';
import { type } from 'os';

const client = new DJS.Client({
    intents: [
        Intents.FLAGS.GUILDS,
        Intents.FLAGS.GUILD_MESSAGES,
    ]
    });

client.on('ready', () => {
    new WOK(client, {
        commandsDir: path.join(__dirname, 'commands'),
        testServers: ['1290745912934531164'],
    })
});

client.login(process.env.TOKEN);


