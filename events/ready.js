const { Events, ActivityType } = require("discord.js");

module.exports = {
  name: Events.ClientReady,
  run: async (bot) => {
    bot.client.user.setPresence({
      activities: [
        {
          name: "Listening to Slashcommands!",
          type: ActivityType.Listening,
        },
      ],
      status: "online",
    });

    console.log("Logged in as " + bot.client.user.tag);
  },
};
