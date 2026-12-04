export function isWidgetMountDisabled(): boolean {
    return new URLSearchParams(window.location.search).get("reactedge_mount") === "0";
}
