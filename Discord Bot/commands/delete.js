import axios from "axios"

export default {
    category: 'API Examples',
    description: 'Example of a GET request',

    permissions: ['ADMINISTRATOR'],

    minArgs: 1,
    maxArgs: 1,
    expectedArgs: '<id>',
    expectedArgsTypes: ['NUMBER'],

    slash: 'both',
    testOnly: true,

    callback: async ({ args }) => {
        let url = `https://jsonplaceholder.typicode.com/posts/${args[0]}`;
        const { data } = await axios.delete(url);
        console.log(data);
    },
}