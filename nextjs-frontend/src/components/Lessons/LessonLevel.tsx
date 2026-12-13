import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Vocabularytrainer } from "@reactedge/nextjs-adapter/components";
import VocabularyGamePrompt from "./VocabularyGamePrompt";

type LessonLevelProps = {
    level: "beginner" | "intermediate" | "advanced";
    title: string;
    gameTitle: string;
    borderColour: string;
    tint: string;
    children: ReactNode;
};

export default function LessonLevel({
    level,
    title,
    gameTitle,
    borderColour,
    tint,
    children,
}: LessonLevelProps) {
    const cardStyle = { borderTopColor: borderColour, backgroundColor: tint };

    return (
        <div
            id={level}
            className="grid scroll-mt-28 items-stretch gap-5 md:grid-cols-2"
        >
            <Card className="min-w-0 border-t-4" style={cardStyle}>
                <CardHeader>
                    <h4 className="font-serif text-2xl text-primary">{title}</h4>
                </CardHeader>

                <CardContent className="space-y-4 leading-relaxed">
                    {children}
                    <VocabularyGamePrompt />
                </CardContent>
            </Card>

            <Card className="min-w-0 border-t-4" style={cardStyle}>
                <CardHeader>
                    <h4 className="font-serif text-2xl text-primary">{gameTitle}</h4>
                </CardHeader>
                <CardContent>
                    <Vocabularytrainer widgetInstance={level} />
                </CardContent>
            </Card>
        </div>
    );
}
