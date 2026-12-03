import ReactEdgeStyles from "@/reactedge/components/ReactEdgeStyles";
import { WidgetResourceResolver } from "@/reactedge/Model/widget-resource-resolver";
import { VocabularytrainerClient } from "@/components/reactedge/VocabularytrainerClient";

export default async function Vocabularytrainer() {
    const resources =
        await new WidgetResourceResolver().resolve("vocabularytrainer");

    return (
        <>
            <ReactEdgeStyles css={resources.css} />
            <VocabularytrainerClient
                ssrHtml={resources?.html ?? ""}
                bootstrap={resources?.bootstrap}
            />
        </>
    );
}