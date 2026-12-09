/**
 * Uta brand palette.
 *
 * Recommended 60/30/10 ratio:
 *   60% Pure White    #FFFDFD
 *   30% Vibrant Red   #F21D2F
 *   10% Electric Cyan #00D9E8
 *   accent            #FFD500 (Yellow)
 *
 * Aesthetic: energetic, colorful, futuristic, musical, playful.
 */
export const PALETTE = {
    red: "#F21D2F",
    white: "#FFFDFD",
    cyan: "#00D9E8",
    yellow: "#FFD500",
} as const;

export type PaletteName = keyof typeof PALETTE;

/**
 * Semantic embed accents derived from the palette.
 * Error uses a shade of the brand red so it stays readable next to info embeds.
 */
export const EMBED_COLORS = {
    info: PALETTE.red,
    success: PALETTE.cyan,
    warn: PALETTE.yellow,
    error: "#A41320",
} as const;

/** Converts `#RRGGBB` / `RRGGBB` into the integer form discord.js expects. */
export function hexToInt(hex: string): number | null {
    const normalized = hex.trim().replace(/^#/u, "");
    if (!/^[0-9a-f]{6}$/iu.test(normalized)) {
        return null;
    }

    return Number.parseInt(normalized, 16);
}

/** Normalizes a stored `botSettings.embedColor` value into `#RRGGBB`, falling back to the brand red. */
export function normalizeEmbedColor(value: string | null | undefined): string {
    const parsed = value ? hexToInt(value) : null;

    if (parsed === null) {
        return EMBED_COLORS.info;
    }

    return `#${parsed.toString(16).padStart(6, "0")}`;
}
