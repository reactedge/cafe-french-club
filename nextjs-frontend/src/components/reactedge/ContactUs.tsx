import ReactEdgeStyles from "@/reactedge/components/ReactEdgeStyles";
import { WidgetResourceResolver } from "@/reactedge/Model/widget-resource-resolver";
import { ContactUsClient } from "@/components/reactedge/ContactUsClient";

type ContactUsProps = {
    widgetInstance?: "contactus" | "become_tutor";
};

export default async function ContactUs({
    widgetInstance = "contactus",
}: ContactUsProps) {
    const resources =
        await new WidgetResourceResolver().resolve(widgetInstance);

    return (
        <>
            <ReactEdgeStyles css={resources.css} />
            <ContactUsClient
                key={widgetInstance}
                widgetInstance={widgetInstance}
                ssrHtml={resources?.html ?? ""}
                bootstrap={resources?.bootstrap}
            />
        </>
    );
}
