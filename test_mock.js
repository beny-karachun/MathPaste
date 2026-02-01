window.chrome = {
    runtime: {
        getURL: (path) => path
    },
    storage: {
        local: {
            get: (keys) => Promise.resolve({}),
            set: (obj) => console.log('Stored:', obj)
        }
    }
};
