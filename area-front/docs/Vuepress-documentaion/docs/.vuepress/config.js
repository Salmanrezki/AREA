module.exports = {
    title: 'Area Front',
    description: 'The front-end of the Area project',
    themeConfig: {
        nav: [
            { text: 'Home', link: '/' },
            { text: 'Guide', link: '/guide/' }
        ],
        sidebar: {
            '/guide/': [
                '',
                'Dashboard',
                'Login',
                'Register',
                'Parser'
            ]
        }
    }
};
