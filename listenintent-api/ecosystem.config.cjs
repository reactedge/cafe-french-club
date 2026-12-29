module.exports = {
  apps: [{
    name: "listenintent-api",
    cwd: __dirname,
    script: "src/index.ts",
    interpreter: "node",
    node_args: "--import tsx",
    env: { NODE_ENV: "production" },
  }],
};
