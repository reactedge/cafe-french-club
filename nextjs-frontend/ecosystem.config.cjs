module.exports = {
    apps: [
        {
            name: "reactedge-frontend",
            cwd: "/var/www/french-tutor/nextjs-frontend",
            script: "npm",
            interpreter: "none",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3002,
            },
        },
    ],
};