import axios from 'axios'

export default {
    category: 'API Examples',
    description: 'Example of a GET request',

    permissions: ['ADMINISTRATOR'],

    maxArgs: 1,
    expectedArgs: '<id>',
    expectedArgsTypes: ['NUMBER'],

    slash: 'both',
    testOnly: true,

    callback: async ({ args }) => {
        let url = `https://jsonplaceholder.typicode.com/posts`;
        if (args.length) {
            url += `/${args[0]}`;
        }
        const { data } = await axios.get(url);
        console.log(data);
    },
}