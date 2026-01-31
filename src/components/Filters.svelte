<script>
    import { filter } from "../store.js";

    const options = ["all", "active", "completed"];
</script>

<div
    class="flex justify-center gap-2 mb-8 p-1.5 bg-slate-100 rounded-full w-fit mx-auto"
>
    {#each options as option}
        <button
            class="px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all duration-200 {$filter ===
            option
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'}"
            on:click={() => ($filter = option)}
        >
            {option}
        </button>
    {/each}
</div>
