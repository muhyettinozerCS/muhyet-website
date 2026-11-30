import { slugify } from "./slugify";

export type EssayMeta = {
    slug: string;
    title: string;
    date: string;
    summary: string;
    minutes: number;
};

/** "YYYY-MM-DD" veya "DD-MM-YYYY" biçimindeki tarihi okur. */
export const parseEssayDate = (value: unknown): Date | null => {
    const str = String(value ?? "").trim();
    let m = str.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    m = str.match(/^(\d{1,2})-(\d{1,2})-(\d{4})$/);
    if (m) return new Date(Number(m[3]), Number(m[2]) - 1, Number(m[1]));
    return null;
};

const trDate = new Intl.DateTimeFormat("tr-TR", { day: "numeric", month: "long", year: "numeric" });

/** "18 Mayıs 2025" biçiminde tarih; okunamazsa ham değeri döndürür. */
export const formatEssayDate = (value: unknown): string => {
    const date = parseEssayDate(value);
    return date ? trDate.format(date) : String(value ?? "");
};

/** Dakikada ~200 kelimeye göre okuma süresi (en az 1 dk). */
export const readingMinutes = (markdown: string): number => {
    const words = markdown.replace(/[#>*_`|[\]()-]/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
};

/** Başlığın başındaki emojiyi ayırır (eski içerik için güvenlik). */
export const splitEmoji = (title: string) => {
    const match = title.match(/^(\p{Extended_Pictographic}️?)\s*(.*)$/su);
    return match ? { emoji: match[1], text: match[2] } : { emoji: "", text: title };
};

/** Emojiler ve bayraklar (bölgesel gösterge harfleri). */
const EMOJI = /(?:\p{Extended_Pictographic}|\p{Regional_Indicator})️?/gu;
const stripEmoji = (text: string) => text.replace(EMOJI, "").replace(/\s+/g, " ").trim();

/** Başlık metninden emoji ve numaralandırma temizlenmiş, Türkçe uyumlu id. */
export const headingId = (text: string): string =>
    slugify(stripEmoji(text).replace(/^\d+(\.\d+)*\.?\s*/, "")) || "bolum";

/** Markdown içindeki "## " başlıklarını içindekiler listesi için çıkarır. */
export const extractHeadings = (markdown: string) =>
    markdown
        .split("\n")
        .filter((line) => /^##\s+/.test(line))
        .map((line) => {
            const text = line.replace(/^##\s+/, "").replace(/\*\*/g, "").trim();
            return { id: headingId(text), text: stripEmoji(text) };
        });

const toMeta = (slug: string, data: Record<string, unknown>, content: string): EssayMeta => ({
    slug,
    title: String(data.title || slug).replace(/\s+/g, " ").trim(),
    date: String(data.date || ""),
    summary: String(data.summary || ""),
    minutes: readingMinutes(content),
});

/** Tüm yazıların meta bilgisini yükler, yeniden eskiye sıralar. */
export const loadEssayIndex = async (
    parse: (raw: string) => { data: Record<string, unknown>; content: string }
): Promise<EssayMeta[]> => {
    const res = await fetch("/content/essays/index.json");
    const files: string[] = await res.json();
    const essays = await Promise.all(
        files.map(async (filename) => {
            const raw = await (await fetch(`/content/essays/${filename}`)).text();
            const { data, content } = parse(raw);
            return toMeta(filename.replace(/\.md$/, ""), data, content);
        })
    );
    const time = (e: EssayMeta) => parseEssayDate(e.date)?.getTime() ?? 0;
    return essays.sort((a, b) => time(b) - time(a));
};
