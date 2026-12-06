import ReactEdgeStyles from "@/reactedge/components/ReactEdgeStyles";
import { WidgetResourceResolver } from "@/reactedge/Model/widget-resource-resolver";
import { VocabularytrainerClient } from "@/components/reactedge/VocabularytrainerClient";

const widgetInstances = {
    random: "vocabularytrainer",
    beginner: "vocabularybeginnertrainer",
    intermediate: "vocabularyintermediatetrainer",
    advanced: "vocabularyadvancedtrainer",
} as const;

type VocabularytrainerProps = {
    widgetInstance?: keyof typeof widgetInstances;
};

export default async function Vocabularytrainer({
    widgetInstance = "random",
}: VocabularytrainerProps) {
    const instanceName = widgetInstances[widgetInstance];
    const resources =
        await new WidgetResourceResolver().resolve(instanceName);

    return (
        <>
            <ReactEdgeStyles css={resources.css} />
            <VocabularytrainerClient
                key={instanceName}
                widgetInstance={instanceName}
                ssrHtml={resources.html}
                bootstrap={resources.bootstrap}
            />
        </>
    );
}
