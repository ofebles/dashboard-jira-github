<script lang="ts">
    import { Avatar as AvatarPrimitive } from "bits-ui";
    import { cn } from "$lib/utils";

    let { class: className = undefined, ...rest } = $props();
</script>

<AvatarPrimitive.Image
    class={cn("aspect-square h-full w-full", className)}
    {...rest}
/>
