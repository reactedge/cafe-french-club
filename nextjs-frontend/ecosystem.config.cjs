module.exports = {
    apps: [
        {
            name: "french-tutor-frontend",
            cwd: "/var/www/french-tutor/nextjs-frontend",
            script: "pnpm",
            interpreter: "none",
            args: "start",
            env: {
                NODE_ENV: "production",
                PORT: 3002,
            },
        },
    ],
};