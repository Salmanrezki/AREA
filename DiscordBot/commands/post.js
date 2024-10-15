import axios from 'axios'

export default {
    category: 'API Examples',
    description: 'Example of a GET request',

    permissions: ['ADMINISTRATOR'],

    slash: 'both',
    testOnly: true,

    callback: async ({  }) => {
        const {data} = await axios.post('https://jsonplaceholder.typicode.com/posts', {
            title: 'foo',
            body: 'bar',
            userId: 1
        },
        {
            headers: {
                'Content-type': 'application/json',
            },
        }
    )
    console.log(data);
    },
}