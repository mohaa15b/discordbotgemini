const { Client, GatewayIntentBits } = require("discord.js");
const { GoogleGenAI } = require("@google/genai");

const config = require("./config.json");

const ai = new GoogleGenAI({apiKey: config.GEMINI_API_KEY});

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once("ready", function () {
    console.log("Client ready!");
});

client.on("interactionCreate" , async function (interaction) {
    if (interaction.commandName === "judge") {
        const situation = interaction.options.getString("situation");

        try {
            await interaction.deferReply();

            const response = await ai.models.generateContent({
                model: "gemini-3.5-flash",
                contents: situation,
                config: {
                    systemInstruction: "You are a virtual assistant designed to help people in their general life problems. analyze their situation and tell them your opinion."
                }
            });

            await interaction.editReply(response.text);

            if (response && response.text) {
                await interaction.editReply(response.text);
            } else {
                await interaction.editReply("Gemini boş bir yanıt döndürdü, lütfen tekrar deneyin.");
            }
        }

        catch (error) {
            console.log("Error: " + error);
            await interaction.editReply("Error...");
        }
    }
});

client.login(config.TOKEN);