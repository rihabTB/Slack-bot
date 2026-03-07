const { App } = require('@slack/bolt');

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  signingSecret: process.env.SLACK_SIGNING_SECRET 
});

app.command('/hello', async ({ command, ack, say }) => {
  await ack(); 
  await say(`Hello, <@${command.user_id}>!`);
});

app.message(async ({ message, say }) => {
  console.log(`Message received: ${message.text}`);
});

(async () => {
  await app.start(process.env.PORT || 3000);
  console.log('⚡️ Bolt app is running!');
})();