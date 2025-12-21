<script lang="ts">
    import { Tooltip as TooltipPrimitive } from "bits-ui";
    import { cn } from "$lib/utils";
    import { slide } from "svelte/transition";

    let {
        class: className = undefined,
        sideOffset = 4,
        children,
        ...rest
    }: {
        class?: string;
        sideOffset?: number;
        children?: import("svelte").Snippet;
        [key: string]: any;
    } = $props();
</script>

<TooltipPrimitive.Content
    {sideOffset}
    class={cn(
        "z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md transition-all",
        className,
    )}
    {...rest}
>
    {@render children?.()}
</TooltipPrimitive.Content>
