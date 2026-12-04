import ReactEdgeStyles from "@/reactedge/components/ReactEdgeStyles";
import { WidgetResourceResolver } from "@/reactedge/Model/widget-resource-resolver";
import { CategoryfaqClient } from "@/components/reactedge/CategoryfaqClient";

interface CategoryfaqProps {
    entityId: string;
}

export default async function Categoryfaq({
    entityId
}: CategoryfaqProps) {
    const resources =
        await new WidgetResourceResolver().resolve(
            "categoryfaq",
            entityId
        );

    return (
        <>
            <ReactEdgeStyles css={resources.css} />
            <CategoryfaqClient
                ssrHtml={resources?.html ?? ""}
                bootstrap={resources?.bootstrap}
            />
        </>
    );
}