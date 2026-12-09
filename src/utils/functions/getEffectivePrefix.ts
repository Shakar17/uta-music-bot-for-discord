import { type Uta } from "../../structures/Uta.js";

export function getEffectivePrefix(client: Uta, guildId: string | null): string {
    if (!guildId) {
        return client.config.mainPrefix;
    }
    const guildPrefix = client.data.getPrefix(guildId);
    return guildPrefix ?? client.config.mainPrefix;
}
