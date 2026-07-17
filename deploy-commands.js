const { REST, Routes, SlashCommandBuilder } = require("discord.js");
const config = require("./config.json")

const commands = [
    new SlashCommandBuilder()
        .setName("judge")
        .setDescription("Tell the AI your situation and let them analyze it.")
        .addStringOption(options =>
            options.setName("situation")
            .setDescription("Write your situation.")
            .setRequired(true)
        )
].map (command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(config.TOKEN);

(async () => {
    try {
        console.log("Slash komutları Discord'a yükleniyor...");

        await rest.put(
            Routes.applicationGuildCommands(config.CLIENT_ID, config.GUILD_ID),
            { body: commands },
        );

        console.log("Komutlar başarıyla yüklendi! Artık /judge kullanılabilir.");
    } catch (error) {
        console.error("Yükleme Hatası:", error);
    }
})();