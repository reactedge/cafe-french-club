type Letter = 'A' | 'B' | 'C';

export type Puzzle = {
    lines: [string, string];
    choices: Record<Letter, string>;
    correct: Letter;
    feedback: string;
};

// Two display lines, the meaning, then two distractors.
const idioms = [
    ["Donner sa langue", "au chat", "To give up guessing", "To keep a secret", "To speak softly"],
    ["Avoir le cœur", "sur la main", "To be generous", "To be nervous", "To fall in love"],
    ["Tomber", "dans les pommes", "To faint", "To get lost", "To have good luck"],
    ["Poser", "un lapin", "To stand someone up", "To make a wish", "To take a break"],
    ["Avoir un chat", "dans la gorge", "To have a frog in your throat", "To be hungry", "To feel guilty"],
    ["Mettre les pieds", "dans le plat", "To put your foot in it", "To cook for friends", "To hurry up"],
    ["Coûter les yeux", "de la tête", "To cost a fortune", "To look expensive", "To be a bargain"],
    ["Prendre ses jambes", "à son cou", "To run away", "To stretch your legs", "To slow down"],
    ["Avoir la tête", "dans les nuages", "To be daydreaming", "To be ambitious", "To feel dizzy"],
    ["Se mettre sur son", "trente-et-un", "To get dressed up", "To arrive late", "To celebrate a birthday"],
    ["Raconter", "des salades", "To tell lies", "To share recipes", "To give advice"],
    ["Avoir du pain", "sur la planche", "To have a lot to do", "To be well fed", "To earn a living"],
    ["Faire la grasse", "matinée", "To sleep in", "To eat a big breakfast", "To get up early"],
    ["Jeter", "l’éponge", "To give up", "To start cleaning", "To get angry"],
] as const;

export function puzzleForDate(date: unknown): Puzzle | undefined {
    if (typeof date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return;
    const timestamp = Date.parse(date);
    // Date.parse normalises some impossible dates into the next month.
    if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date) return;

    const day = timestamp / 86_400_000;
    const index = ((day % idioms.length) + idioms.length) % idioms.length;
    const [first, second, meaning, other, last] = idioms[index];
    const answers: string[] = [other, last];
    const position = Math.abs(day) % 3;
    answers.splice(position, 0, meaning);

    return {
        lines: [first, second],
        choices: { A: answers[0], B: answers[1], C: answers[2] },
        correct: (['A', 'B', 'C'] as const)[position],
        feedback: `Bravo! “${first} ${second}” means “${meaning.toLowerCase()}”.`,
    };
}
