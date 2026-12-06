export default function VocabularyGamePrompt() {
    return (
        <p className="mt-10 border-l-4 border-accent pl-4 font-serif text-xl italic leading-relaxed text-primary">
            “Try the vocabulary game{" "}
            <span className="md:hidden">below</span>
            <span className="hidden md:inline">on the right</span>
            {" "}to see if this level feels right for you. Have fun, and tell us
            your score so we can help you find the right place to start.”
        </p>
    );
}
