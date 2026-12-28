type Letter = 'A' | 'B' | 'C';

export type Puzzle = {
    lines: [string, string];
    choices: Record<Letter, string>;
    correct: Letter;
    feedback: string;
};

// Two display lines, the meaning, then two distractors.
const idioms = [
    ["Avoir", "la pêche", "To feel full of energy", "To be hungry", "To be in a hurry"],
    ["Mettre la main", "à la pâte", "To pitch in and help", "To get in the way", "To take a break"],
    ["Avoir les yeux", "plus gros que le ventre", "To take more food than you can eat", "To eat very slowly", "To leave room for dessert"],
    ["Avoir un coup", "de foudre", "To fall in love at first sight", "To lose your temper", "To get caught in the rain"],
    ["Filer", "à l’anglaise", "To slip away without saying goodbye", "To miss the last train", "To leave in a hurry after an argument"],
    ["En faire", "tout un fromage", "To make a big fuss about something", "To keep everyone waiting", "To share something fairly"],
    ["Avoir", "le cafard", "To feel down", "To feel embarrassed", "To be afraid of the dark"],
    ["Mettre la puce", "à l’oreille", "To make someone suspect something", "To whisper a secret", "To give someone a compliment"],
    ["Couper les cheveux", "en quatre", "To split hairs", "To make a quick decision", "To change your appearance"],
    ["Tourner", "autour du pot", "To beat around the bush", "To go back to the beginning", "To repeat yourself"],
    ["Prendre le taureau", "par les cornes", "To tackle a problem head-on", "To make a risky bet", "To ask someone for permission"],
    ["Mettre de l’eau", "dans son vin", "To soften your stance", "To celebrate a victory", "To change the subject"],
    ["Faire", "chou blanc", "To come up empty-handed", "To get lucky", "To start from scratch"],
    ["Avoir un poil", "dans la main", "To be lazy", "To be clumsy", "To be good at gardening"],
    ["Être au bout", "du rouleau", "To be completely worn out", "To be nearly finished with a task", "To run out of money"],
    ["Casser", "les pieds", "To get on someone’s nerves", "To trip over something", "To make someone laugh"],
    ["Passer du coq", "à l’âne", "To jump from one topic to another", "To get the order of events wrong", "To change your mind"],
    ["Tirer les vers", "du nez", "To coax information out of someone", "To tell someone off", "To make up an excuse"],
    ["Avoir les deux pieds", "dans le même sabot", "To be slow to act", "To stand your ground", "To follow in someone’s footsteps"],
    ["Se creuser", "les méninges", "To rack your brains", "To forget what you were saying", "To learn something by heart"],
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
